import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import LanguageSwitcher from '../components/LanguageSwitcher'

function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { lang } = useLanguage()
  
  const [translations, setTranslations] = useState({
    login: 'Login',
    email: 'Email',
    password: 'Password',
    noAccount: 'No account? Register',
    loginFailed: 'Login failed',
    welcome: 'Welcome to FINEDU - a financial literacy app, to learn about finance and enhance your finance skills.'
  })

  useEffect(() => {
    const translateTexts = async () => {
      if (lang === 'en') {
        setTranslations({
          login: 'Login',
          email: 'Email',
          password: 'Password',
          noAccount: 'No account? Register',
          loginFailed: 'Login failed',
          welcome: 'Welcome to FINEDU - a financial literacy app, to learn about finance and enhance your finance skills.'
        })
        return
      }

      const translationMap = {
        hi: {
          login: 'लॉगिन',
          email: 'ईमेल',
          password: 'पासवर्ड',
          noAccount: 'खाता नहीं है? पंजीकरण करें',
          loginFailed: 'लॉगिन असफल',
          welcome: 'FINEDU में आपका स्वागत है - एक वित्तीय साक्षरता ऐप, वित्त के बारे में सीखने और अपने वित्त कौशल को बढ़ाने के लिए।'
        },
        kn: {
          login: 'ಲಾಗಿನ್',
          email: 'ಇಮೇಲ್',
          password: 'ಪಾಸ್ವರ್ಡ್',
          noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ? ನೋಂದಣಿ ಮಾಡಿ',
          loginFailed: 'ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ',
          welcome: 'FINEDU ಗೆ ಸ್ವಾಗತ - ಹಣಕಾಸಿನ ಬಗ್ಗೆ ಕಲಿಯಲು ಮತ್ತು ನಿಮ್ಮ ಹಣಕಾಸು ಕೌಶಲ್ಯಗಳನ್ನು ಹೆಚ್ಚಿಸಲು ಒಂದು ಹಣಕಾಸು ಸಾಕ್ಷರತೆ ಅಪ್ಲಿಕೇಶನ್।'
        },
        mr: {
          login: 'लॉगिन',
          email: 'ईमेल',
          password: 'पासवर्ड',
          noAccount: 'खाते नाही? नोंदणी करा',
          loginFailed: 'लॉगिन अयशस्वी',
          welcome: 'FINEDU मध्ये आपले स्वागत आहे - एक आर्थिक साक्षरता अॅप, अर्थव्यवस्था शिकण्यासाठी आणि आपले आर्थिक कौशल्य वाढवण्यासाठी।'
        }
      }
      
      if (translationMap[lang]) {
        setTranslations(translationMap[lang])
      }
    }
    
    translateTexts()
  }, [lang])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      if (response.ok) {
        const data = await response.json()
        localStorage.setItem('token', data.token)
        navigate('/dashboard')
      } else {
        const data = await response.json()
        setError(data.error || translations.loginFailed)
      }
    } catch (err) {
      setError(translations.loginFailed)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      
      <div className="relative max-w-md w-full mx-4 animate-fade-in">
        {/* Language Switcher */}
        <div className="flex justify-end mb-6">
          <div className="glass-effect rounded-xl p-2">
            <LanguageSwitcher />
          </div>
        </div>

        {/* Main Login Card */}
        <div className="glass-effect rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50">
          {/* Logo and Welcome Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl gradient-bg mb-4 shadow-lg">
              <span className="text-white text-3xl font-bold">F</span>
            </div>
            <h1 className="text-4xl font-bold gradient-text mb-3">FINEDU</h1>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl p-4 border border-blue-200/50 dark:border-blue-700/50">
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                {translations.welcome}
              </p>
            </div>
          </div>

          {/* Login Form */}
          <div className="space-y-6">
            <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {translations.login} 🚀
            </h2>
            
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400 text-lg">📧</span>
                  </div>
                  <input
                    type="email"
                    placeholder={translations.email}
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400 text-lg">🔒</span>
                  </div>
                  <input
                    type="password"
                    placeholder={translations.password}
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>
              </div>
              
              {error && (
                <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700/50 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl text-sm">
                  <div className="flex items-center space-x-2">
                    <span>⚠️</span>
                    <span>{error}</span>
                  </div>
                </div>
              )}
              
              <button
                type="submit"
                className="w-full btn-gradient text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-all duration-200"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>{translations.login}</span>
                  <span>→</span>
                </span>
              </button>
            </form>
            
            {/* Links */}
            <div className="text-center space-y-3 pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
              <div>
                <Link 
                  to="/forgot-password" 
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium transition-colors duration-200"
                >
                  🔑 Forgot Password?
                </Link>
              </div>
              <div>
                <Link 
                  to="/register" 
                  className="inline-flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors duration-200"
                >
                  <span>🆕</span>
                  <span>{translations.noAccount}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage