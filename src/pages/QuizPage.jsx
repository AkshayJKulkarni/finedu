import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import Navbar from '../components/Navbar'
import api from '../lib/api'

function QuizPage() {
  const { contentId } = useParams()
  const { lang } = useLanguage()
  const navigate = useNavigate()
  const [quiz, setQuiz] = useState(null)
  const [translatedQuiz, setTranslatedQuiz] = useState(null)
  const [answers, setAnswers] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)
  
  const getText = (key) => {
    const translations = {
      loadingQuiz: { en: 'Loading quiz...', hi: 'क्विज़ लोड हो रहा है...', kn: 'ಕ್ವಿಜ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ...', mr: 'क्विझ लोड होत आहे...' },
      quizNotFound: { en: 'Quiz not found', hi: 'क्विज़ नहीं मिला', kn: 'ಕ್ವಿಜ್ ಸಿಗಲಿಲ್ಲ', mr: 'क्विझ सापडली नाही' },
      quiz: { en: 'Quiz', hi: 'क्विज़', kn: 'ಕ್ವಿಜ್', mr: 'क्विझ' },
      quizComplete: { en: 'Quiz Complete!', hi: 'क्विज़ पूरा!', kn: 'ಕ್ವಿಜ್ ಪೂರ್ಣಗೊಂಡಿದೆ!', mr: 'क्विझ पूर्ण!' },
      youScored: { en: 'You scored', hi: 'आपने स्कोर किया', kn: 'ನೀವು ಸ್ಕೋರ್ ಮಾಡಿದ್ದೀರಿ', mr: 'तुम्ही स्कोअर केले' },
      backToDashboard: { en: 'Back to Dashboard', hi: 'डैशबोर्ड पर वापस जाएं', kn: 'ಡ್ಯಾಶ್ಬೋರ್ಡ್ ಗೆ ಹೋಗಿ', mr: 'डॅशबोर्डवर परत जा' },
      submitQuiz: { en: 'Submit Quiz', hi: 'क्विज़ जमा करें', kn: 'ಕ್ವಿಜ್ ಸಮರ್ಪಿಸಿ', mr: 'क्विझ सबमिट करा' },
      submitting: { en: 'Submitting...', hi: 'जमा कर रहे हैं...', kn: 'ಸಮರ್ಪಿಸಲಾಗುತ್ತಿದೆ...', mr: 'सबमिट करत आहे...' },
      answerAllQuestions: { en: 'Please answer all questions before submitting.', hi: 'जमा करने से पहले कृपया सभी प्रश्नों का उत्तर दें।', kn: 'ಸಮರ್ಪಿಸುವ ಮುಂದೆ ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ.', mr: 'सबमिट करण्यापूर्वी कृपया सर्व प्रश्नांची उत्तरे द्या.' },
      failedToSubmit: { en: 'Failed to submit quiz. Please try again.', hi: 'क्विज़ जमा करने में असफल। कृपया पुनः प्रयास करें।', kn: 'ಕ್ವಿಜ್ ಸಮರ್ಪಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', mr: 'क्विझ सबमिट करण्यात अयशस्वी. कृपया पुन्हा प्रयत्न करा.' }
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
    fetchQuiz()
  }, [contentId, lang])
  
  useEffect(() => {
    if (quiz && lang !== 'en') {
      translateQuiz()
    } else {
      setTranslatedQuiz(quiz)
    }
  }, [quiz, lang])
  
  const translateQuiz = async () => {
    if (!quiz) return
    
    const translatedQuestions = await Promise.all(
      quiz.questions.map(async (question) => {
        const translatedQuestion = await translateText(question.question)
        const translatedOptions = await Promise.all(
          question.options.map(option => translateText(option))
        )
        return {
          ...question,
          question: translatedQuestion,
          options: translatedOptions
        }
      })
    )
    
    setTranslatedQuiz({
      ...quiz,
      questions: translatedQuestions
    })
  }

  const fetchQuiz = async () => {
    try {
      const response = await api.get(`/quiz/${contentId}?lang=${lang}`)
      const quizData = {
        contentId,
        questions: response.data,
        total: response.data.length
      }
      setQuiz(quizData)
      setAnswers(new Array(response.data.length).fill(null))
    } catch (error) {
      console.error('Error fetching quiz:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAnswerChange = (questionIndex, optionIndex) => {
    const newAnswers = [...answers]
    newAnswers[questionIndex] = optionIndex
    setAnswers(newAnswers)
  }

  const submitQuiz = async () => {
    if (answers.includes(null)) {
      alert(getText('answerAllQuestions'))
      return
    }

    setSubmitting(true)
    try {
      const response = await api.post('/quiz/submit', {
        contentId,
        answers
      })
      setResult(response.data)
    } catch (error) {
      console.error('Error submitting quiz:', error)
      alert(getText('failedToSubmit'))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto p-6">
          <div className="text-center">{getText('loadingQuiz')}</div>
        </div>
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto p-6">
          <div className="text-center text-red-600">{getText('quizNotFound')}</div>
        </div>
      </div>
    )
  }

  if (result) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto p-6">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h1 className="text-3xl font-bold mb-6">{getText('quizComplete')}</h1>
            <div className="text-6xl font-bold text-blue-600 mb-4">
              {result.score}/{result.total}
            </div>
            <p className="text-xl text-gray-600 mb-8">
              {getText('youScored')} {Math.round((result.score / result.total) * 100)}%
            </p>
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium text-lg"
            >
              {getText('backToDashboard')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-2xl font-bold mb-6">{getText('quiz')}</h1>
          
          <div className="space-y-8">
            {(translatedQuiz || quiz).questions.map((question, questionIndex) => (
              <div key={questionIndex} className="border-b pb-6 last:border-b-0">
                <h3 className="text-lg font-semibold mb-4">
                  {questionIndex + 1}. {question.question}
                </h3>
                
                <div className="space-y-2">
                  {question.options.map((option, optionIndex) => (
                    <label
                      key={optionIndex}
                      className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="radio"
                        name={`question-${questionIndex}`}
                        value={optionIndex}
                        checked={answers[questionIndex] === optionIndex}
                        onChange={() => handleAnswerChange(questionIndex, optionIndex)}
                        className="mr-3"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={submitQuiz}
              disabled={submitting || answers.includes(null)}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-md font-medium text-lg"
            >
              {submitting ? getText('submitting') : getText('submitQuiz')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QuizPage