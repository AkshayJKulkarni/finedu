import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { useTranslation } from 'react-i18next'

function ProgressDashboard() {
  const { t } = useTranslation()
  const [progress, setProgress] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProgress()
  }, [])

  const fetchProgress = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/progress/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      
      if (response.ok) {
        const data = await response.json()
        setProgress(data)
      } else {
        setError('Failed to load progress')
      }
    } catch (err) {
      setError('Failed to load progress')
    }
  }

  if (error) {
    return <div className="text-red-600 p-4">{error}</div>
  }

  if (!progress) {
    return <div className="p-4">Loading progress...</div>
  }

  const barData = [{ name: 'Quizzes Taken', value: progress.quizzesTaken }]
  const pieData = [
    { name: 'Score', value: progress.avgScore },
    { name: 'Remaining', value: 100 - progress.avgScore }
  ]

  const motivationalMessage = progress.avgScore >= 70 
    ? t('greatJob')
    : t('keepPracticing')

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h2 className="text-2xl font-bold mb-6">{t('yourProgress')}</h2>
      
      <div className="mb-6 p-4 bg-blue-50 rounded-lg text-center">
        <p className="text-lg font-medium text-blue-800">{motivationalMessage}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">{t('quizzesTaken')}</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Bar dataKey="value" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">{t('avgScore')}</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                dataKey="value"
              >
                <Cell fill="#10B981" />
                <Cell fill="#E5E7EB" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="text-center mt-2">
            <span className="text-2xl font-bold">{progress.avgScore}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProgressDashboard