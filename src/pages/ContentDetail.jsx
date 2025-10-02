import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import Navbar from '../components/Navbar'
import api from '../lib/api'

function ContentDetail() {
  const { id } = useParams()
  const { lang } = useLanguage()
  const navigate = useNavigate()
  const [content, setContent] = useState(null)
  const [translatedContent, setTranslatedContent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isCompleted, setIsCompleted] = useState(false)
  const [showToast, setShowToast] = useState(false)
  
  const getText = (key) => {
    const translations = {
      loadingContent: { en: 'Loading content...', hi: 'सामग्री लोड हो रही है...', kn: 'ವಿಷಯ ಲೋಡ್ ಆಗುತ್ತಿದೆ...', mr: 'सामग्री लोड होत आहे...' },
      contentNotFound: { en: 'Content not found', hi: 'सामग्री नहीं मिली', kn: 'ವಿಷಯ ಸಿಗಲಿಲ್ಲ', mr: 'सामग्री सापडली नाही' },
      saved: { en: 'Saved', hi: 'सेव हो गया', kn: 'ಸೇವ್ ಆಗಿದೆ', mr: 'सेव्ह झाले' },
      completed: { en: 'Completed', hi: 'पूर्ण', kn: 'ಪೂರ್ಣಗೊಂಡಿದೆ', mr: 'पूर्ण' },
      markAsRead: { en: 'Mark as Read', hi: 'पढ़ा गया के रूप में चिह्नित करें', kn: 'ಓದಿದ ಎಂದು ಗುರುತಿಸಿ', mr: 'वाचले म्हणून चिन्हांकित करा' },
      startQuiz: { en: 'Start Quiz', hi: 'क्विज़ शुरू करें', kn: 'ಕ್ವಿಜ್ ಪ್ರಾರಂಭಿಸಿ', mr: 'क्विझ सुरू करा' },
      questions: { en: 'questions', hi: 'प्रश्न', kn: 'ಪ್ರಶ್ನೆಗಳು', mr: 'प्रश्न' }
    }
    return translations[key]?.[lang] || translations[key]?.en || key
  }
  
  const translateText = async (text) => {
    if (lang === 'en' || !text) return text
    try {
      const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${lang}`)
      const data = await response.json()
      return data.responseData.translatedText || text
    } catch (error) {
      return text
    }
  }

  useEffect(() => {
    fetchContent()
  }, [id, lang])
  
  useEffect(() => {
    if (content && lang !== 'en') {
      translateContent()
    } else {
      setTranslatedContent(content)
    }
  }, [content, lang])
  
  const translateContent = async () => {
    if (!content) return
    
    const translatedTitle = await translateText(content.title)
    const translatedDescription = await translateText(content.description)
    const translatedBody = await translateText(content.body)
    
    setTranslatedContent({
      ...content,
      title: translatedTitle,
      description: translatedDescription,
      body: translatedBody
    })
  }

  const fetchContent = async () => {
    try {
      const response = await api.get(`/content/${id}?lang=${lang}`)
      setContent(response.data)
      
      // Check if already completed
      const progressRes = await api.get('/progress')
      const userProgress = progressRes.data.find(p => p.contentId._id === id)
      setIsCompleted(userProgress?.completed || false)
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      setLoading(false)
    }
  }

  const markAsRead = async () => {
    try {
      await api.post('/progress', {
        contentId: id,
        action: 'read'
      })
      setIsCompleted(true)
      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)
    } catch (error) {
      console.error('Error marking as read:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto p-6">
          <div className="text-center">{getText('loadingContent')}</div>
        </div>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto p-6">
          <div className="text-center text-red-600">{getText('contentNotFound')}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Toast notification */}
      {showToast && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg z-50">
          {getText('saved')}
        </div>
      )}

      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold mb-4">{translatedContent?.title || content.title}</h1>
          
          {(translatedContent?.description || content.description) && (
            <p className="text-lg text-gray-600 mb-6">{translatedContent?.description || content.description}</p>
          )}
          
          <div className="prose max-w-none mb-8">
            {(translatedContent?.body || content.body).includes('<') ? (
              <div dangerouslySetInnerHTML={{ __html: translatedContent?.body || content.body }} />
            ) : (
              <div className="whitespace-pre-wrap">{translatedContent?.body || content.body}</div>
            )}
          </div>

          <div className="flex gap-4">
            <button
              onClick={markAsRead}
              disabled={isCompleted}
              className={`px-6 py-2 rounded-md font-medium ${
                isCompleted
                  ? 'bg-green-100 text-green-800 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isCompleted ? getText('completed') : getText('markAsRead')}
            </button>

            {content.quiz && content.quiz.length > 0 && (
              <button
                onClick={() => navigate(`/quiz/${id}`)}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md font-medium"
              >
                {getText('startQuiz')} ({content.quiz.length} {getText('questions')})
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContentDetail