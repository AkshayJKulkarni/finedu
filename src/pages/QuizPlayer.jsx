import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Navbar from '../components/Navbar'

function QuizPlayer() {
  const { topicId } = useParams()
  const { t } = useTranslation()
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [quizComplete, setQuizComplete] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchQuestions()
  }, [])

  const fetchQuestions = async () => {
    try {
      const response = await fetch(`/api/content/topics/${topicId}`)
      if (response.ok) {
        const data = await response.json()
        setQuestions(data.questions || [])
      } else {
        setError('Failed to load questions')
      }
    } catch (err) {
      setError('Failed to load questions')
    }
  }

  const submitAnswer = () => {
    if (selectedAnswer === null) return
    
    const newAnswers = [...answers, selectedAnswer]
    setAnswers(newAnswers)
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
    } else {
      submitQuiz(newAnswers)
    }
  }

  const submitQuiz = async (finalAnswers) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/quiz/submit', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ topicId, answers: finalAnswers })
      })
      
      if (response.ok) {
        const data = await response.json()
        setResult(data)
        setQuizComplete(true)
      } else {
        setError('Failed to submit quiz')
      }
    } catch (err) {
      setError('Failed to submit quiz')
    }
  }

  const retryQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setSelectedAnswer(null)
    setFeedback(null)
    setQuizComplete(false)
    setResult(null)
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto p-6">
          <div className="text-red-600">{error}</div>
        </div>
      </div>
    )
  }

  if (quizComplete && result) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto p-6">
          <div className="bg-white rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">{t('quizComplete')}</h2>
            <div className="text-6xl font-bold text-blue-600 mb-4">{result.score}%</div>
            <div className="mb-6">
              {result.correct.map((isCorrect, index) => (
                <span key={index} className={`inline-block w-4 h-4 rounded-full mx-1 ${
                  isCorrect ? 'bg-green-500' : 'bg-red-500'
                }`}></span>
              ))}
            </div>
            <button
              onClick={retryQuiz}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium"
            >
              {t('retryQuiz')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto p-6">
          <div>Loading questions...</div>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg p-8">
          <div className="mb-4">
            <span className="text-sm text-gray-500">
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          
          <h2 className="text-xl font-semibold mb-6">{question.question}</h2>
          
          <div className="space-y-3 mb-6">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => setSelectedAnswer(index)}
                className={`w-full text-left p-4 border rounded-lg hover:bg-gray-50 ${
                  selectedAnswer === index ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          
          <button
            onClick={submitAnswer}
            disabled={selectedAnswer === null}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md font-medium"
          >
            {currentQuestion < questions.length - 1 ? 'Next Question' : 'Submit Quiz'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default QuizPlayer