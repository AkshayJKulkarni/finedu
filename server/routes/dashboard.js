import express from 'express'
import User from '../models/User.js'
import Content from '../models/Content.js'
import UserProgress from '../models/UserProgress.js'
import QuizResult from '../models/QuizResult.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// GET /api/dashboard - Get user dashboard data
router.get('/', auth, async (req, res) => {
  try {
    const userId = req.user.id

    // Get user profile
    const user = await User.findById(userId, 'name email streak longestStreak')
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    // Get total content count
    const totalContents = await Content.countDocuments()

    // Get completed count for user
    const completedCount = await UserProgress.countDocuments({ 
      userId, 
      completed: true 
    })

    // Calculate progress percentage
    const progressPercent = totalContents > 0 ? 
      Math.round((completedCount / totalContents) * 100) : 0

    // Get recent quiz results (last 5) with valid contentId only
    const recentQuizResults = await QuizResult.find({ 
      userId,
      contentId: { $ne: null }
    })
      .populate('contentId', 'title')
      .sort({ submittedAt: -1 })
      .limit(5)
      .select('score total submittedAt')

    const formattedQuizResults = recentQuizResults
      .filter(result => result.contentId && result.contentId.title)
      .map(result => ({
        contentTitle: result.contentId.title,
        score: result.score,
        total: result.total,
        submittedAt: result.submittedAt
      }))

    // Calculate average score from valid results only
    const allQuizResults = await QuizResult.find({ 
      userId,
      contentId: { $ne: null },
      total: { $gt: 0 }
    })
    const averageScore = allQuizResults.length > 0 ? 
      Math.round(allQuizResults.reduce((sum, result) => 
        sum + (result.score / result.total * 100), 0) / allQuizResults.length) : 0

    res.json({
      profile: {
        name: user.name,
        email: user.email
      },
      totalContents,
      completedCount,
      progressPercent,
      recentQuizResults: formattedQuizResults,
      averageScore,
      currentStreak: user.streak,
      longestStreak: user.longestStreak
    })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

export default router