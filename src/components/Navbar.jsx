import { useNavigate, Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { lang, setLang } = useLanguage()
  const { isDark, toggleTheme } = useTheme()
  const token = localStorage.getItem('token')
  
  const getText = (key) => {
    const translations = {
      dashboard: { en: 'Dashboard', hi: 'डैशबोर्ड', kn: 'ಡ್ಯಾಶ್ಬೋರ್ಡ್', mr: 'डॅशबोर्ड' },
      learn: { en: 'Learn', hi: 'सीखें', kn: 'ಕಲಿಯಿರಿ', mr: 'शिका' },
      logout: { en: 'Logout', hi: 'लॉगआउट', kn: 'ಲಾಗ್ಆವ್ಟ್', mr: 'लॉगआउट' }
    }
    return translations[key]?.[lang] || translations[key]?.en || key
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  if (!token) return null

  return (
    <nav className="glass-effect sticky top-0 z-50 border-b border-white/20 dark:border-gray-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-2xl font-bold gradient-text">FinEdu</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            <Link 
              to="/dashboard" 
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isActive('/dashboard') 
                  ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'
              }`}
            >
              <span className="flex items-center space-x-2">
                <span>📊</span>
                <span>{getText('dashboard')}</span>
              </span>
            </Link>
            <Link 
              to="/learn" 
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isActive('/learn') 
                  ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'
              }`}
            >
              <span className="flex items-center space-x-2">
                <span>📚</span>
                <span>{getText('learn')}</span>
              </span>
            </Link>
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-3">
            {/* Language Selector */}
            <div className="relative">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="appearance-none bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 pr-8 text-sm font-medium text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="en">🇺🇸 EN</option>
                <option value="hi">🇮🇳 हिं</option>
                <option value="kn">🇮🇳 ಕನ್</option>
                <option value="mr">🇮🇳 मर</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <span className="text-lg">{isDark ? '☀️' : '🌙'}</span>
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
            >
              <span className="flex items-center space-x-2">
                <span>🚪</span>
                <span>{getText('logout')}</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-white/20 dark:border-gray-700/50">
        <div className="px-4 py-3 space-y-1">
          <Link 
            to="/dashboard" 
            className={`block px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
              isActive('/dashboard') 
                ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'
            }`}
          >
            📊 {getText('dashboard')}
          </Link>
          <Link 
            to="/learn" 
            className={`block px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
              isActive('/learn') 
                ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'
            }`}
          >
            📚 {getText('learn')}
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar