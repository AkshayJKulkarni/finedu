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
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full space-y-8">
        <div className="flex justify-end mb-4">
          <LanguageSwitcher />
        </div>
        <div>
          <div className="text-center mb-8 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700">
            <h1 className="text-3xl font-bold text-blue-600 mb-3">FINEDU</h1>
            <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed">
              {translations.welcome}
            </p>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">{translations.login}</h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <input
              type="email"
              placeholder={translations.email}
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 dark:text-white"
              required
            />
            <input
              type="password"
              placeholder={translations.password}
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 dark:text-white"
              required
            />
          </div>
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
          >
            {translations.login}
          </button>
          <div className="text-center space-y-2">
            <div>
              <Link to="/forgot-password" className="text-indigo-600 hover:text-indigo-500 text-sm">
                Forgot Password?
              </Link>
            </div>
            <div>
              <Link to="/register" className="text-indigo-600 hover:text-indigo-500">
                {translations.noAccount}
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LoginPage