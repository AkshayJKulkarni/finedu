import express from 'express'
import UserProgress from '../models/UserProgress.js'
import auth from '../middleware/auth.js'
import { updateStreakForUser } from '../utils/streakHelper.js'

const router = express.Router()

// POST /api/progress - Track user progress
router.post('/', auth, async (req, res) => {
  try {
    const { contentId, action } = req.body
    const userId = req.user.id

    let progress = await UserProgress.findOne({ userId, contentId })

    if (!progress) {
      progress = new UserProgress({ userId, contentId })
    }

    if (action === 'read' || action === 'completed') {
      progress.completed = true
    }

    progress.lastAccessed = new Date()
    await progress.save()

    // Update streak
    await updateStreakForUser(userId)

    res.json({ message: 'Progress updated', progress })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/progress - Get user's progress
router.get('/', auth, async (req, res) => {
  try {
    const progress = await UserProgress.find({ userId: req.user.id })
      .populate('contentId', 'title')
      .sort({ lastAccessed: -1 })

    res.json(progress)
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

export default router