import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { sendOTPEmail, sendOTPConsole } from '../utils/emailService.js'

// In-memory OTP storage (use Redis in production)
const otpStore = new Map()

const router = express.Router()

// Register
router.post('/register', async (req, res) => {
  try {
    console.log('Registration request received:', req.body)
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    
    const user = new User({
      name,
      email,
      password: hashedPassword
    })

    await user.save()
    console.log('User registered successfully:', email)
    res.status(201).json({ message: 'User registered successfully' })
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ error: 'Server error: ' + error.message })
  }
})

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' })
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.json({ token })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

// Forgot Password - Send OTP
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body
    const user = await User.findOne({ email })
    
    if (!user) {
      return res.status(404).json({ error: 'Email not found' })
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    
    // Store OTP with expiry (5 minutes)
    otpStore.set(email, {
      otp,
      expires: Date.now() + 5 * 60 * 1000
    })

    // Try to send email, fallback to console in development
    let emailResult
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      emailResult = await sendOTPEmail(email, otp)
    } else {
      emailResult = sendOTPConsole(email, otp)
    }
    
    if (emailResult.success) {
      res.json({ 
        message: 'OTP sent to email',
        mode: emailResult.mode || 'email'
      })
    } else {
      // Fallback to console if email fails
      sendOTPConsole(email, otp)
      res.json({ 
        message: 'OTP sent (check console in development mode)',
        mode: 'console'
      })
    }
  } catch (error) {
    console.error('Forgot password error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// Verify OTP
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body
    const storedOTP = otpStore.get(email)
    
    if (!storedOTP || storedOTP.expires < Date.now()) {
      return res.status(400).json({ error: 'OTP expired' })
    }
    
    if (storedOTP.otp !== otp) {
      return res.status(400).json({ error: 'Invalid OTP' })
    }
    
    res.json({ message: 'OTP verified' })
  } catch (error) {
    console.error('OTP verification error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// Reset Password
router.post('/reset-password', async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body
    const storedOTP = otpStore.get(email)
    
    if (!storedOTP || storedOTP.expires < Date.now() || storedOTP.otp !== otp) {
      return res.status(400).json({ error: 'Invalid or expired OTP' })
    }
    
    const hashedPassword = await bcrypt.hash(newPassword, 10)
    await User.findOneAndUpdate({ email }, { password: hashedPassword })
    
    // Clear OTP
    otpStore.delete(email)
    
    res.json({ message: 'Password updated successfully' })
  } catch (error) {
    console.error('Reset password error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

export default router