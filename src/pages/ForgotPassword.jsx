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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      
      <div className="relative max-w-md w-full mx-4 animate-fade-in">
        <div className="glass-effect rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50">
          {/* Logo Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl gradient-bg mb-4 shadow-lg">
              <span className="text-white text-3xl font-bold">F</span>
            </div>
            <h1 className="text-4xl font-bold gradient-text mb-3">FINEDU</h1>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl p-4 border border-blue-200/50 dark:border-blue-700/50">
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                {getWelcomeMessage()}
              </p>
            </div>
          </div>

          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              🔐 Reset Password
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {step === 1 && 'Enter your email to receive an OTP'}
              {step === 2 && 'Check your email and enter the OTP'}
              {step === 3 && 'Create a new secure password'}
              {step === 4 && 'Password reset successful!'}
            </p>
          </div>

          {step === 1 && (
            <form onSubmit={handleSendOTP} className="space-y-5">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-400 text-lg">📧</span>
                </div>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full btn-gradient text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-all duration-200"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Send OTP</span>
                  <span>📤</span>
                </span>
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleVerifyOTP} className="space-y-5">
              <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700/50 rounded-xl p-4 mb-4">
                <div className="flex items-center space-x-2 text-blue-700 dark:text-blue-300">
                  <span>📬</span>
                  <span className="text-sm font-medium">OTP sent to {email}</span>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-400 text-lg">🔢</span>
                </div>
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="w-full pl-12 pr-4 py-4 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-center text-2xl font-mono tracking-widest"
                  maxLength="6"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full btn-gradient text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-all duration-200"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Verify OTP</span>
                  <span>✅</span>
                </span>
              </button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleResetPassword} className="space-y-5">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-400 text-lg">🔐</span>
                </div>
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  minLength="6"
                  required
                />
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Password must be at least 6 characters long
              </div>
              <button
                type="submit"
                className="w-full btn-gradient text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-all duration-200"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Update Password</span>
                  <span>🔄</span>
                </span>
              </button>
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-8">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                <span className="text-4xl">🎉</span>
              </div>
              <h3 className="text-xl font-semibold text-green-600 dark:text-green-400 mb-2">
                Password Updated Successfully!
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                You can now login with your new password
              </p>
              <Link 
                to="/login" 
                className="inline-flex items-center space-x-2 btn-gradient text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105"
              >
                <span>🔑</span>
                <span>Go to Login</span>
              </Link>
            </div>
          )}

          {message && (
            <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700/50 text-green-600 dark:text-green-400 px-4 py-3 rounded-xl text-sm text-center">
              <div className="flex items-center justify-center space-x-2">
                <span>✅</span>
                <span>{message}</span>
              </div>
            </div>
          )}
          
          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700/50 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl text-sm text-center">
              <div className="flex items-center justify-center space-x-2">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            </div>
          )}

          {step !== 4 && (
            <div className="text-center pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
              <Link 
                to="/login" 
                className="inline-flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors duration-200"
              >
                <span>←</span>
                <span>Back to Login</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword