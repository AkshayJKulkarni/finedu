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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6 animate-fade-in">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-bg mb-4 shadow-lg">
            <span className="text-white text-2xl">📚</span>
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-4">{getText('learn')}</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our comprehensive financial literacy curriculum designed to enhance your financial knowledge and skills.
          </p>
        </div>
        
        {/* Lessons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessons.map((lesson, index) => (
            <div 
              key={lesson._id} 
              className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 card-hover relative overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full -translate-y-10 translate-x-10"></div>
              
              {/* Completion Badge */}
              {lesson.completed && (
                <div className="absolute top-4 right-4 z-10">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg flex items-center space-x-1">
                    <span>✓</span>
                    <span>{getText('completed')}</span>
                  </div>
                </div>
              )}
              
              {/* Content */}
              <div className="relative z-10">
                {/* Topic Icon */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4 shadow-md">
                  <span className="text-white text-xl">
                    {lesson.title.includes('Budget') ? '💰' :
                     lesson.title.includes('Save') ? '💵' :
                     lesson.title.includes('Invest') ? '📈' :
                     lesson.title.includes('Insurance') ? '🛡️' :
                     lesson.title.includes('Credit') ? '💳' :
                     lesson.title.includes('Tax') ? '📄' :
                     lesson.title.includes('Loan') ? '🏦' :
                     lesson.title.includes('UPI') || lesson.title.includes('Digital') ? '📱' :
                     '📚'}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                  {lesson.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3 leading-relaxed">
                  {lesson.description}
                </p>
                
                {/* Progress indicator if completed */}
                {lesson.completed && lesson.score > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                      <span>Quiz Score</span>
                      <span className="font-semibold">{lesson.score}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${lesson.score}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                <button
                  onClick={() => navigate(`/content/${lesson._id}`)}
                  className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 transform group-hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 ${
                    lesson.completed 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white focus:ring-green-500' 
                      : 'btn-gradient text-white focus:ring-blue-500'
                  }`}
                >
                  <span className="flex items-center justify-center space-x-2">
                    <span>{lesson.completed ? 'Review' : getText('read')}</span>
                    <span className="transform group-hover:translate-x-1 transition-transform">
                      {lesson.completed ? '🔄' : '→'}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Empty State */}
        {lessons.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <span className="text-4xl">📚</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">No Lessons Available</h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              {getText('noLessons')}
            </p>
          </div>
        )}
        
        {/* Stats Footer */}
        {lessons.length > 0 && (
          <div className="mt-16 text-center">
            <div className="inline-flex items-center space-x-8 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl px-8 py-4 border border-white/20 dark:border-gray-700/50">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{lessons.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Topics</div>
              </div>
              <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {lessons.filter(l => l.completed).length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
              </div>
              <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {Math.round((lessons.filter(l => l.completed).length / lessons.length) * 100) || 0}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Progress</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LearnPage