import { useNavigate, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

function Navbar() {
  const navigate = useNavigate()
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

  if (!token) return null

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold text-gray-800 dark:text-white">FinEdu</span>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-700 dark:text-white"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            <Link to="/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              {getText('dashboard')}
            </Link>
            <Link to="/learn" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              {getText('learn')}
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              {getText('logout')}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar