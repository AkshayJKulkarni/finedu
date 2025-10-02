import express from 'express'
import User from '../models/User.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// GET /api/streak - Get user's streak data
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id, 'streak longestStreak lastActiveDate')
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({
      streak: user.streak,
      longestStreak: user.longestStreak,
      lastActiveDate: user.lastActiveDate
    })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

export default router