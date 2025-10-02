import express from 'express'
import Content from '../models/Content.js'
import QuizResult from '../models/QuizResult.js'
import UserProgress from '../models/UserProgress.js'
import auth from '../middleware/auth.js'
import { getUserDifficultyLevel } from '../utils/difficultyAdapter.js'

const router = express.Router()

// GET /api/recommend/:userId - Get personalized recommendations
router.get('/:userId', auth, async (req, res) => {
  try {
    const userId = req.params.userId

    // Get user's quiz results
    const quizResults = await QuizResult.find({ userId }).populate('contentId', 'title')
    
    if (quizResults.length > 0) {
      // Calculate average score per content
      const contentScores = {}
      quizResults.forEach(result => {
        // Skip if contentId is null or undefined
        if (!result.contentId || !result.contentId._id) {
          return
        }
        
        const contentId = result.contentId._id.toString()
        const scorePercent = (result.score / result.total) * 100
        
        if (!contentScores[contentId]) {
          contentScores[contentId] = {
            title: result.contentId.title,
            scores: [],
            totalScore: 0,
            count: 0
          }
        }
        
        contentScores[contentId].scores.push(scorePercent)
        contentScores[contentId].totalScore += scorePercent
        contentScores[contentId].count += 1
      })

      // Find lowest scoring topic < 60%
      let lowestScore = 100
      let lowestContent = null

      Object.values(contentScores).forEach(content => {
        const avgScore = content.totalScore / content.count
        if (avgScore < 60 && avgScore < lowestScore) {
          lowestScore = avgScore
          lowestContent = {
            title: content.title,
            score: Math.round(avgScore)
          }
        }
      })

      if (lowestContent) {
        // Get recommended difficulty for struggling topic
        const contentId = Object.keys(contentScores).find(id => 
          contentScores[id].title === lowestContent.title
        )
        const recommendedDifficulty = await getUserDifficultyLevel(userId, contentId)
        
        let difficultyAdvice = ''
        if (recommendedDifficulty === 'easy') {
          difficultyAdvice = ' We\'ll start with easier questions to build your confidence.'
        } else if (recommendedDifficulty === 'medium') {
          difficultyAdvice = ' Try the medium-level questions to improve gradually.'
        }
        
        return res.json({
          recommended: {
            title: lowestContent.title,
            reason: `You scored ${lowestContent.score}% on this quiz. Review it again to improve.${difficultyAdvice}`
          }
        })
      }
    }

    // Get learning progression recommendations
    const allContent = await Content.find({}).sort({ createdAt: 1 }) // Get in order of creation
    const completedProgress = await UserProgress.find({ userId, completed: true })
    const completedIds = completedProgress.map(p => p.contentId.toString())

    // Define learning path progression
    const learningPath = [
      'Budgeting Basics',
      'Banking Fundamentals', 
      'Digital Payments & UPI',
      'Credit Cards & Credit Score',
      'Loans & EMIs',
      'Insurance Planning',
      'Tax Planning & Savings',
      'Mutual Funds & SIP',
      'Stock Market Basics',
      'Retirement Planning'
    ]

    // Find next topic in learning path
    for (const topicTitle of learningPath) {
      const topic = allContent.find(content => content.title === topicTitle)
      if (topic && !completedIds.includes(topic._id.toString())) {
        const completedBasics = completedIds.length
        let reason = "Continue your structured learning journey with this essential topic."
        
        if (completedBasics === 0) {
          reason = "Start your financial literacy journey with budgeting fundamentals."
        } else if (completedBasics < 3) {
          reason = "Build your foundation with this core financial concept."
        } else if (completedBasics < 6) {
          reason = "Expand your knowledge with this important financial topic."
        } else {
          reason = "Advance your expertise with this investment topic."
        }
        
        return res.json({
          recommended: {
            title: topic.title,
            reason: reason
          }
        })
      }
    }

    // If all basic topics completed, suggest advanced topics
    const uncompletedContent = allContent.find(content => 
      !completedIds.includes(content._id.toString())
    )

    if (uncompletedContent) {
      return res.json({
        recommended: {
          title: uncompletedContent.title,
          reason: "Explore this advanced financial topic to deepen your expertise."
        }
      })
    }

    // All completed
    res.json({
      recommended: {
        title: "All lessons completed. Great work!",
        reason: "You've mastered all available content. Check back for new lessons!"
      }
    })

  } catch (error) {
    console.error('Recommendation error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

export default router