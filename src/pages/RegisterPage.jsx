import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import LanguageSwitcher from '../components/LanguageSwitcher'

function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { lang } = useLanguage()
  
  const getText = (key) => {
    const translations = {
      register: { en: 'Register', hi: 'पंजीकरण करें', kn: 'ನೋಂದಣಿ ಮಾಡಿ' },
      name: { en: 'Name', hi: 'नाम', kn: 'ಹೆಸರು' },
      email: { en: 'Email', hi: 'ईमेल', kn: 'ಇಮೇಲ್' },
      password: { en: 'Password', hi: 'पासवर्ड', kn: 'ಪಾಸ್‌ವರ್ಡ್' },
      alreadyAccount: { en: 'Already have an account? Login', hi: 'पहले से खाता है? लॉगिन करें', kn: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ? ಲಾಗಿನ್ ಮಾಡಿ' },
      registrationFailed: { en: 'Registration failed', hi: 'पंजीकरण असफल', kn: 'ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ' }
    }
    return translations[key]?.[lang] || translations[key]?.en || key
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      if (response.ok) {
        navigate('/login')
      } else {
        const data = await response.json()
        setError(data.error || getText('registrationFailed'))
      }
    } catch (err) {
      setError(getText('registrationFailed'))
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      
      <div className="relative max-w-md w-full mx-4 animate-fade-in">
        {/* Language Switcher */}
        <div className="flex justify-end mb-6">
          <div className="glass-effect rounded-xl p-2">
            <LanguageSwitcher />
          </div>
        </div>

        {/* Main Register Card */}
        <div className="glass-effect rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50">
          {/* Logo and Welcome Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl gradient-bg mb-4 shadow-lg">
              <span className="text-white text-3xl font-bold">F</span>
            </div>
            <h1 className="text-4xl font-bold gradient-text mb-3">FINEDU</h1>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-2xl p-4 border border-purple-200/50 dark:border-purple-700/50">
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                {lang === 'hi' ? 'FINEDU में आपका स्वागत है - एक वित्तीय साक्षरता ऐप, वित्त के बारे में सीखने और अपने वित्त कौशल को बढ़ाने के लिए।' :
                 lang === 'kn' ? 'FINEDU ಗೆ ಸ್ವಾಗತ - ಹಣಕಾಸಿನ ಬಗ್ಗೆ ಕಲಿಯಲು ಮತ್ತು ನಿಮ್ಮ ಹಣಕಾಸು ಕೌಶಲ್ಯಗಳನ್ನು ಹೆಚ್ಚಿಸಲು ಒಂದು ಹಣಕಾಸು ಸಾಕ್ಷರತೆ ಅಪ್ಲಿಕೇಶನ್।' :
                 'Welcome to FINEDU - a financial literacy app, to learn about finance and enhance your finance skills.'}
              </p>
            </div>
          </div>

          {/* Register Form */}
          <div className="space-y-6">
            <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {getText('register')} 🚀
            </h2>
            
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400 text-lg">👤</span>
                  </div>
                  <input
                    type="text"
                    placeholder={getText('name')}
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400 text-lg">📧</span>
                  </div>
                  <input
                    type="email"
                    placeholder={getText('email')}
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400 text-lg">🔒</span>
                  </div>
                  <input
                    type="password"
                    placeholder={getText('password')}
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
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
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-all duration-200 transform hover:scale-105"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>{getText('register')}</span>
                  <span>✨</span>
                </span>
              </button>
            </form>
            
            {/* Links */}
            <div className="text-center pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
              <Link 
                to="/login" 
                className="inline-flex items-center space-x-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium transition-colors duration-200"
              >
                <span>🔑</span>
                <span>{getText('alreadyAccount')}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage