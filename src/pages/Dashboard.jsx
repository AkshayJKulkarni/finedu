import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { useLanguage } from '../context/LanguageContext'
import Navbar from '../components/Navbar'
import Badges from '../components/Badges'
import api from '../lib/api'

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null)
  const [nextLesson, setNextLesson] = useState(null)
  const [recommendation, setRecommendation] = useState(null)
  const [loading, setLoading] = useState(true)
  const { lang } = useLanguage()
  const navigate = useNavigate()
  
  const getText = (key) => {
    const translations = {
      welcome: { en: 'Welcome', hi: 'स्वागत है', kn: 'ಸ್ವಾಗತ', mr: 'स्वागत' },
      learningProgress: { en: 'Learning Progress', hi: 'सीखने की प्रगति', kn: 'ಕಲಿಕೆಯ ಪ್ರಗತಿ', mr: 'शिकण्याची प्रगती' },
      streakPerformance: { en: 'Streak & Performance', hi: 'स्ट्रीक और प्रदर्शन', kn: 'ಸ್ಟ್ರೀಕ್ ಮತ್ತು ಕಾರ್ಯಕ್ಷಮತೆ', mr: 'स्ट्रीक आणि कामगिरी' },
      recommendedForYou: { en: 'Recommended for You', hi: 'आपके लिए सुझाव', kn: 'ನಿಮಗಾಗಿ ಶಿಫಾರಸು', mr: 'तुमच्यासाठी शिफारस' },
      recentQuizResults: { en: 'Recent Quiz Results', hi: 'हाल के क्विज़ परिणाम', kn: 'ಇತ್ತೀಚಿನ ಕ್ವಿಜ್ ಫಲಿತಾಂಶಗಳು', mr: 'अलीकडील क्विझ परिणाम' },
      recommendedNext: { en: 'Recommended Next', hi: 'अगला सुझाव', kn: 'ಮುಂದಿನ ಶಿಫಾರಸು', mr: 'पुढील शिफारस' },
      quickActions: { en: 'Quick Actions', hi: 'त्वरित कार्य', kn: 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು', mr: 'त्वरित कृती' },
      startLearning: { en: 'Start Learning', hi: 'सीखना शुरू करें', kn: 'ಕಲಿಕೆ ಪ್ರಾರಂಭಿಸಿ', mr: 'शिकणे सुरू करा' },
      browseLessons: { en: 'Browse Lessons', hi: 'पाठ ब्राउज़ करें', kn: 'ಪಾಠಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ', mr: 'धडे ब्राउझ करा' },
      lessonsCompleted: { en: 'lessons completed', hi: 'पाठ पूरे हुए', kn: 'ಪಾಠಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ', mr: 'धडे पूर्ण झाले' },
      dayStreak: { en: 'day streak', hi: 'दिन की स्ट्रीक', kn: 'ದಿನದ ಸ್ಟ್ರೀಕ್', mr: 'दिवसांची स्ट्रीक' },
      longestStreak: { en: 'Longest streak', hi: 'सबसे लंबी स्ट्रीक', kn: 'ಅತಿ ಉದ್ದದ ಸ್ಟ್ರೀಕ್', mr: 'सर्वात लांब स्ट्रीक' },
      averageScore: { en: 'Average score', hi: 'औसत स्कोर', kn: 'ಸರಾಸರಿ ಸ್ಕೋರ್', mr: 'सरासरी स्कोअर' },
      greatJob: { en: 'Great job! You\'ve completed all lessons.', hi: 'बहुत बढ़िया! आपने सभी पाठ पूरे कर लिए हैं।', kn: 'ಅದ್ಭುತ! ನೀವು ಎಲ್ಲಾ ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.', mr: 'छान! तुम्ही सर्व धडे पूर्ण केले आहेत.' }
    }
    return translations[key]?.[lang] || translations[key]?.en || key
  }

  useEffect(() => {
    fetchDashboardData()
  }, [lang])

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/dashboard')
      setDashboardData(response.data)
      
      // Get user ID from token (assuming it's stored in the user object)
      const token = localStorage.getItem('token')
      if (token) {
        const payload = JSON.parse(atob(token.split('.')[1]))
        const userId = payload.userId
        
        // Fetch personalized recommendation
        const recommendRes = await api.get(`/recommend/${userId}`)
        setRecommendation(recommendRes.data.recommended)
      }
      
      // Fetch next lesson if not all completed
      if (response.data.completedCount < response.data.totalContents) {
        try {
          const [contentRes, progressRes] = await Promise.all([
            api.get('/content'),
            api.get('/progress')
          ])
          
          const completedIds = progressRes.data
            .filter(p => p.completed && p.contentId)
            .map(p => p.contentId._id || p.contentId)
          
          const nextUncompleted = contentRes.data.find(content => 
            !completedIds.includes(content._id)
          )
          
          setNextLesson(nextUncompleted)
        } catch (error) {
          console.log('Error fetching next lesson:', error)
          // Fallback: get first content item
          try {
            const contentRes = await api.get('/content')
            setNextLesson(contentRes.data[0])
          } catch (fallbackError) {
            console.log('Fallback failed:', fallbackError)
          }
        }
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      // Fallback data for demo when not authenticated
      setDashboardData({
        profile: { name: 'Demo User', email: 'demo@example.com' },
        totalContents: 32,
        completedCount: 0,
        progressPercent: 0,
        recentQuizResults: [],
        averageScore: 0,
        currentStreak: 0,
        longestStreak: 0
      })
      
      // Set first lesson as next lesson
      try {
        const contentRes = await api.get('/content')
        if (contentRes.data && contentRes.data.length > 0) {
          setNextLesson(contentRes.data[0])
        }
      } catch (contentError) {
        console.log('Could not fetch content for fallback:', contentError)
      }
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-6xl mx-auto p-6">
          <div className="text-center">Loading dashboard...</div>
        </div>
      </div>
    )
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-6xl mx-auto p-6">
          <div className="text-center text-red-600">Failed to load dashboard</div>
        </div>
      </div>
    )
  }

  const chartData = dashboardData.recentQuizResults
    .filter(result => result.contentTitle && result.score !== undefined && result.total > 0)
    .map(result => ({
      name: result.contentTitle.length > 20 ? result.contentTitle.substring(0, 20) + '...' : result.contentTitle,
      score: Math.round((result.score / result.total) * 100)
    }))

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Welcome Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome, {dashboardData.profile.name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-300">{dashboardData.profile.email}</p>
        </div>

        {/* Progress & Streak */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{getText('learningProgress')}</h2>
            <div className="mb-2">
              <span className="text-sm text-gray-600">
                {dashboardData.completedCount} of {dashboardData.totalContents} {getText('lessonsCompleted')}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${dashboardData.progressPercent}%` }}
              ></div>
            </div>
            <div className="mt-2 text-right text-sm font-medium text-blue-600">
              {dashboardData.progressPercent}%
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{getText('streakPerformance')}</h2>
            <div className="space-y-3">
              <div className="flex items-center">
                <span className="text-2xl mr-2">🔥</span>
                <span className="text-lg font-medium">
                  {dashboardData.currentStreak} {getText('dayStreak')}
                </span>
              </div>
              <div className="text-sm text-gray-600">
                {getText('longestStreak')}: {dashboardData.longestStreak} days
              </div>
              <div className="text-sm text-gray-600">
                {getText('averageScore')}: {dashboardData.averageScore}%
              </div>
            </div>
          </div>
        </div>

        {/* Badges */}
        <Badges 
          completedCount={dashboardData.completedCount}
          currentStreak={dashboardData.currentStreak}
          averageScore={dashboardData.averageScore}
        />

        {/* Personalized Recommendation */}
        {recommendation && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">📚 {getText('recommendedForYou')}</h2>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
              <h3 className="font-medium text-blue-900 mb-2">{recommendation.title}</h3>
              <p className="text-blue-700 text-sm">{recommendation.reason}</p>
            </div>
          </div>
        )}

        {/* Recent Quiz Results Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{getText('recentQuizResults')}</h2>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => [`${value}%`, 'Score']} />
                <Bar dataKey="score" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <div className="text-4xl mb-2">📊</div>
              <p>Take some quizzes to see your performance chart here!</p>
            </div>
          )}
        </div>

        {/* Recommended Next */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{getText('recommendedNext')}</h2>
          {dashboardData.completedCount < dashboardData.totalContents ? (
            nextLesson ? (
              <div className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-900 border-l-4 border-blue-400 p-4 rounded">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-blue-900 dark:text-blue-100 mb-1">{nextLesson.title}</h3>
                      <p className="text-blue-700 dark:text-blue-200 text-sm mb-2">{nextLesson.description}</p>
                      <div className="text-xs text-blue-600 dark:text-blue-300">
                        Progress: {dashboardData.completedCount}/{dashboardData.totalContents} topics completed
                      </div>
                    </div>
                    <button
                      onClick={() => navigate(`/content/${nextLesson._id}`)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium ml-4"
                    >
                      {getText('startLearning')}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-300">Loading next lesson...</p>
            )
          ) : (
            <div className="text-center py-4">
              <span className="text-2xl mb-2 block">🎉</span>
              <p className="text-lg font-medium text-green-600">
                {getText('greatJob')}
              </p>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">{getText('quickActions')}</h2>
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/learn')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-medium"
            >
              {getText('browseLessons')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard