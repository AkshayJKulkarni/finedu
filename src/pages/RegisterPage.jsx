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
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div className="flex justify-end mb-4">
          <LanguageSwitcher />
        </div>
        <div>
          <div className="text-center mb-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h1 className="text-3xl font-bold text-blue-600 mb-3">FINEDU</h1>
            <p className="text-gray-700 text-base leading-relaxed">
              {lang === 'hi' ? 'FINEDU में आपका स्वागत है - एक वित्तीय साक्षरता ऐप, वित्त के बारे में सीखने और अपने वित्त कौशल को बढ़ाने के लिए।' :
               lang === 'kn' ? 'FINEDU ಗೆ ಸ್ವಾಗತ - ಹಣಕಾಸಿನ ಬಗ್ಗೆ ಕಲಿಯಲು ಮತ್ತು ನಿಮ್ಮ ಹಣಕಾಸು ಕೌಶಲ್ಯಗಳನ್ನು ಹೆಚ್ಚಿಸಲು ಒಂದು ಹಣಕಾಸು ಸಾಕ್ಷರತೆ ಅಪ್ಲಿಕೇಶನ್।' :
               'Welcome to FINEDU - a financial literacy app, to learn about finance and enhance your finance skills.'}
            </p>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">{getText('register')}</h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <input
              type="text"
              placeholder={getText('name')}
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 dark:text-white"
              required
            />
            <input
              type="email"
              placeholder={getText('email')}
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 dark:text-white"
              required
            />
            <input
              type="password"
              placeholder={getText('password')}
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
            {getText('register')}
          </button>
          <div className="text-center">
            <Link to="/login" className="text-indigo-600 hover:text-indigo-500">
              {getText('alreadyAccount')}
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RegisterPage