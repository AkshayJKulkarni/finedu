import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import Navbar from '../components/Navbar'
import Badges from '../components/Badges'
import api from '../lib/api'

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null)
  const [nextLesson, setNextLesson] = useState(null)
  const [recommendation, setRecommendation] = useState(null)
  const [loading, setLoading] = useState(true)
  const { lang } = useLanguage()
  const { isDark } = useTheme()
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
      // Get user info from token if available
      let userName = 'Demo User'
      let userEmail = 'demo@example.com'
      
      try {
        const token = localStorage.getItem('token')
        if (token) {
          const payload = JSON.parse(atob(token.split('.')[1]))
          userName = payload.name || 'User'
          userEmail = payload.email || 'user@example.com'
        }
      } catch (tokenError) {
        console.log('Could not parse token:', tokenError)
      }
      
      // Fallback data for demo when backend is not available
      setDashboardData({
        profile: { name: userName, email: userEmail },
        totalContents: 32,
        completedCount: 5,
        progressPercent: 16,
        recentQuizResults: [
          { contentTitle: 'Budgeting Basics', score: 8, total: 10 },
          { contentTitle: 'Saving Strategies', score: 9, total: 10 },
          { contentTitle: 'Investment Fundamentals', score: 7, total: 10 }
        ],
        averageScore: 80,
        currentStreak: 3,
        longestStreak: 7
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
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <Navbar />
        <div className="max-w-6xl mx-auto p-6">
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center animate-pulse">
              <span className="text-white text-2xl">📊</span>
            </div>
            <div className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Loading Dashboard...</div>
            <div className="text-gray-600 dark:text-gray-400">Please wait while we fetch your data</div>
          </div>
        </div>
      </div>
    )
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <Navbar />
        <div className="max-w-6xl mx-auto p-6">
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center">
              <span className="text-white text-2xl">⚠️</span>
            </div>
            <div className="text-xl font-semibold text-red-600 dark:text-red-400 mb-2">Failed to Load Dashboard</div>
            <div className="text-gray-600 dark:text-gray-400 mb-4">There was an error loading your dashboard data</div>
            <button 
              onClick={() => window.location.reload()}
              className="btn-gradient text-white px-6 py-3 rounded-xl font-medium"
            >
              Try Again
            </button>
          </div>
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6 space-y-8 animate-fade-in">
        {/* Welcome Section */}
        <div className="relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 p-8">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="relative">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center">
                <span className="text-white text-2xl font-bold">{dashboardData.profile.name.charAt(0)}</span>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-1">
                  {getText('welcome')}, {dashboardData.profile.name}! 🚀
                </h1>
                <p className="text-gray-600 dark:text-gray-300 text-lg">{dashboardData.profile.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress & Streak */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Learning Progress Card */}
          <div className="lg:col-span-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 card-hover">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{getText('learningProgress')}</h2>
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                <span className="text-2xl">📊</span>
              </div>
            </div>
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {dashboardData.completedCount} of {dashboardData.totalContents} {getText('lessonsCompleted')}
                </span>
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {dashboardData.progressPercent}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${dashboardData.progressPercent}%` }}
                ></div>
              </div>
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Keep going! You're doing great! 🎆
            </div>
          </div>

          {/* Current Streak Card */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 card-hover">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                <span className="text-3xl">🔥</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {dashboardData.currentStreak}
              </div>
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {getText('dayStreak')}
              </div>
            </div>
          </div>

          {/* Average Score Card */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 card-hover">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                <span className="text-3xl">🏆</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {dashboardData.averageScore}%
              </div>
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {getText('averageScore')}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Stats Row */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-700/50">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center">
                <span className="text-lg">📈</span>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{dashboardData.longestStreak}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">{getText('longestStreak')}</div>
              </div>
            </div>
          </div>
          <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-700/50">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center">
                <span className="text-lg">📚</span>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{dashboardData.totalContents}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Total Topics</div>
              </div>
            </div>
          </div>
          <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-700/50">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                <span className="text-lg">✅</span>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{dashboardData.completedCount}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Completed</div>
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
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 card-hover animate-slide-up">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-2xl">📚</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{getText('recommendedForYou')}</h2>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 border-l-4 border-blue-400 p-6 rounded-xl">
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2 text-lg">{recommendation.title}</h3>
              <p className="text-blue-700 dark:text-blue-200">{recommendation.reason}</p>
            </div>
          </div>
        )}

        {/* Recent Quiz Results Chart */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 card-hover">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center">
              <span className="text-2xl">📊</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{getText('recentQuizResults')}</h2>
          </div>
          {chartData.length > 0 ? (
            <div className="bg-gray-50/50 dark:bg-gray-900/50 rounded-xl p-4">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: isDark ? '#9CA3AF' : '#6B7280', fontSize: 12 }}
                  />
                  <YAxis 
                    domain={[0, 100]} 
                    tick={{ fill: isDark ? '#9CA3AF' : '#6B7280', fontSize: 12 }}
                  />
                  <Tooltip 
                    formatter={(value) => [`${value}%`, 'Score']} 
                    contentStyle={{
                      backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Bar 
                    dataKey="score" 
                    fill="url(#colorGradient)" 
                    radius={[4, 4, 0, 0]}
                  />
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.9}/>
                      <stop offset="95%" stopColor="#1D4ED8" stopOpacity={0.7}/>
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <span className="text-4xl">📊</span>
              </div>
              <h3 className="text-lg font-medium mb-2">No Quiz Data Yet</h3>
              <p className="text-sm">Take some quizzes to see your performance chart here!</p>
            </div>
          )}
        </div>

        {/* Recommended Next */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 card-hover">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <span className="text-2xl">🎯</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{getText('recommendedNext')}</h2>
          </div>
          {dashboardData.completedCount < dashboardData.totalContents ? (
            nextLesson ? (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 border border-blue-200 dark:border-blue-700/50 p-6 rounded-xl">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-lg">🚀</span>
                      <h3 className="font-semibold text-blue-900 dark:text-blue-100 text-lg">{nextLesson.title}</h3>
                    </div>
                    <p className="text-blue-700 dark:text-blue-200 mb-3 leading-relaxed">{nextLesson.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-blue-600 dark:text-blue-300">
                      <span className="bg-blue-100 dark:bg-blue-800/50 px-2 py-1 rounded-full">
                        Progress: {dashboardData.completedCount}/{dashboardData.totalContents}
                      </span>
                      <span className="bg-green-100 dark:bg-green-800/50 px-2 py-1 rounded-full text-green-700 dark:text-green-300">
                        Next Up
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/content/${nextLesson._id}`)}
                    className="btn-gradient text-white px-6 py-3 rounded-xl font-medium ml-6 flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                  >
                    <span>{getText('startLearning')}</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center animate-pulse">
                  <span className="text-2xl">🔄</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">Loading next lesson...</p>
              </div>
            )
          ) : (
            <div className="text-center py-8">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                <span className="text-4xl">🎉</span>
              </div>
              <h3 className="text-xl font-semibold text-green-600 dark:text-green-400 mb-2">
                Congratulations!
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {getText('greatJob')}
              </p>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 card-hover">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
              <span className="text-2xl">⚡</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{getText('quickActions')}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/learn')}
              className="group bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-4 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
            >
              <div className="flex items-center justify-center space-x-2">
                <span className="text-lg">📚</span>
                <span>{getText('browseLessons')}</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </button>
            <button
              onClick={() => window.location.reload()}
              className="group bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-6 py-4 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
            >
              <div className="flex items-center justify-center space-x-2">
                <span className="text-lg">🔄</span>
                <span>Refresh Data</span>
                <span className="transform group-hover:rotate-180 transition-transform">↻</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard