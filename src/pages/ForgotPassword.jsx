import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import api from '../lib/api'

function ForgotPassword() {
  const [step, setStep] = useState(1) // 1: email, 2: otp, 3: new password
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const { lang } = useLanguage()

  const handleSendOTP = async (e) => {
    e.preventDefault()
    try {
      const response = await api.post('/auth/forgot-password', { email })
      setMessage('OTP sent to your email')
      setStep(2)
      setError('')
    } catch (err) {
      setError('Email not found')
    }
  }

  const handleVerifyOTP = async (e) => {
    e.preventDefault()
    try {
      const response = await api.post('/auth/verify-otp', { email, otp })
      setMessage('OTP verified. Enter new password')
      setStep(3)
      setError('')
    } catch (err) {
      setError('Invalid OTP')
    }
  }

  const handleResetPassword = async (e) => {
    e.preventDefault()
    try {
      const response = await api.post('/auth/reset-password', { email, otp, newPassword })
      setMessage('Password updated successfully!')
      setStep(4)
      setError('')
    } catch (err) {
      setError('Failed to update password')
    }
  }

  const getWelcomeMessage = () => {
    if (lang === 'hi') return 'FINEDU में आपका स्वागत है - एक वित्तीय साक्षरता ऐप, वित्त के बारे में सीखने और अपने वित्त कौशल को बढ़ाने के लिए।'
    if (lang === 'kn') return 'FINEDU ಗೆ ಸ್ವಾಗತ - ಹಣಕಾಸಿನ ಬಗ್ಗೆ ಕಲಿಯಲು ಮತ್ತು ನಿಮ್ಮ ಹಣಕಾಸು ಕೌಶಲ್ಯಗಳನ್ನು ಹೆಚ್ಚಿಸಲು ಒಂದು ಹಣಕಾಸು ಸಾಕ್ಷರತೆ ಅಪ್ಲಿಕೇಶನ್।'
    return 'Welcome to FINEDU - a financial literacy app, to learn about finance and enhance your finance skills.'
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-blue-600 mb-2">FINEDU</h1>
          <p className="text-gray-600 text-sm">{getWelcomeMessage()}</p>
        </div>

        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Reset Password
          </h2>
        </div>

        {step === 1 && (
          <form onSubmit={handleSendOTP} className="mt-8 space-y-6">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              required
            />
            <button
              type="submit"
              className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium"
            >
              Send OTP
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOTP} className="mt-8 space-y-6">
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              required
            />
            <button
              type="submit"
              className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium"
            >
              Verify OTP
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword} className="mt-8 space-y-6">
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              required
            />
            <button
              type="submit"
              className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium"
            >
              Update Password
            </button>
          </form>
        )}

        {step === 4 && (
          <div className="text-center">
            <p className="text-green-600 mb-4">Password updated successfully!</p>
            <Link to="/login" className="text-blue-600 hover:text-blue-500">
              Go to Login
            </Link>
          </div>
        )}

        {message && <div className="text-green-600 text-sm text-center">{message}</div>}
        {error && <div className="text-red-600 text-sm text-center">{error}</div>}

        <div className="text-center">
          <Link to="/login" className="text-blue-600 hover:text-blue-500">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword