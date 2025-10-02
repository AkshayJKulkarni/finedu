import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import Navbar from '../components/Navbar'
import api from '../lib/api'

function LearnPage() {
  const [lessons, setLessons] = useState([])
  const [loading, setLoading] = useState(true)
  const { lang } = useLanguage()
  const navigate = useNavigate()
  
  const getText = (key) => {
    const translations = {
      learn: { en: 'Learn', hi: 'सीखें', kn: 'ಕಲಿಯಿರಿ', mr: 'शिका' },
      completed: { en: 'Completed', hi: 'पूर्ण', kn: 'ಪೂರ್ಣಗೊಂಡಿದೆ', mr: 'पूर्ण' },
      read: { en: 'Read', hi: 'पढ़ें', kn: 'ಓದಿ', mr: 'वाचा' },
      noLessons: { en: 'No lessons available yet.', hi: 'अभी तक कोई पाठ उपलब्ध नहीं।', kn: 'ಇನ್ನೂ ಯಾವುದೇ ಪಾಠಗಳು ಉಪಲಬ್ಧವಿಲ್ಲ.', mr: 'अजून कोणतेही धडे उपलब्ध नाहीत.' },
      loadingLessons: { en: 'Loading lessons...', hi: 'पाठ लोड हो रहे हैं...', kn: 'ಪಾಠಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...', mr: 'धडे लोड होत आहेत...' }
    }
    return translations[key]?.[lang] || translations[key]?.en || key
  }

  useEffect(() => {
    fetchData()
  }, [lang])

  const fetchData = async () => {
    try {
      // First fetch content
      const contentRes = await api.get('/content')
      const contents = contentRes.data
      
      // Then try to fetch progress (might fail if not authenticated)
      let progress = []
      try {
        const progressRes = await api.get('/progress')
        progress = progressRes.data
      } catch (progressError) {
        console.log('Progress fetch failed (user might not be logged in):', progressError)
      }

      // Merge content with progress data
      const lessonsWithProgress = contents.map(content => {
        const userProgress = progress.find(p => p.contentId && p.contentId._id === content._id)
        return {
          ...content,
          completed: userProgress?.completed || false,
          score: userProgress?.score || 0
        }
      })

      setLessons(lessonsWithProgress)
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-6xl mx-auto p-6">
          <div className="text-center">{getText('loadingLessons')}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-8">{getText('learn')}</h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map(lesson => (
            <div key={lesson._id} className="bg-white rounded-lg shadow-md p-6 relative">
              {lesson.completed && (
                <div className="absolute top-4 right-4">
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {getText('completed')}
                  </span>
                </div>
              )}
              
              <h3 className="text-xl font-semibold mb-3 pr-20">{lesson.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-3">{lesson.description}</p>
              
              <button
                onClick={() => navigate(`/content/${lesson._id}`)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-medium transition-colors"
              >
                {getText('read')}
              </button>
            </div>
          ))}
        </div>
        
        {lessons.length === 0 && (
          <div className="text-center text-gray-500 mt-12">
            {getText('noLessons')}
          </div>
        )}
      </div>
    </div>
  )
}

export default LearnPage