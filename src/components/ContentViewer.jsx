import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function ContentViewer() {
  const { t } = useTranslation()
  const [topics, setTopics] = useState([])
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetchTopics()
  }, [])

  const fetchTopics = async () => {
    try {
      const response = await fetch('/api/content/topics')
      if (response.ok) {
        const data = await response.json()
        setTopics(data)
      } else {
        setError('Failed to load topics')
      }
    } catch (err) {
      setError('Failed to load topics')
    }
  }

  const fetchTopicDetails = async (id) => {
    try {
      const response = await fetch(`/api/content/topics/${id}`)
      if (response.ok) {
        const data = await response.json()
        setSelectedTopic(data)
      } else {
        setError('Failed to load topic details')
      }
    } catch (err) {
      setError('Failed to load topic details')
    }
  }

  const startQuiz = () => {
    navigate(`/quiz/${selectedTopic.id}`)
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {error && <div className="text-red-600 mb-4">{error}</div>}
      
      {!selectedTopic ? (
        <div>
          <h2 className="text-2xl font-bold mb-6">{t('learningTopics')}</h2>
          <div className="grid gap-4">
            {topics.map(topic => (
              <div
                key={topic.id}
                onClick={() => fetchTopicDetails(topic.id)}
                className="p-4 border rounded-lg cursor-pointer hover:bg-gray-50"
              >
                <h3 className="font-semibold">{topic.title}</h3>
                <span className="text-sm text-gray-500">{topic.lang}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <button
            onClick={() => setSelectedTopic(null)}
            className="mb-4 text-blue-600 hover:text-blue-800"
          >
            {t('backToTopics')}
          </button>
          <div className="bg-white border rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-bold mb-4">{selectedTopic.title}</h2>
            <div className="space-y-3 mb-6">
              {selectedTopic.sections?.map((section, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded">
                  {section}
                </div>
              ))}
            </div>
            <button
              onClick={startQuiz}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-medium"
            >
              {t('startQuiz')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ContentViewer