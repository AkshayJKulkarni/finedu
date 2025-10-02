import express from 'express'
import Content from '../models/Content.js'
import QuizResult from '../models/QuizResult.js'
import UserProgress from '../models/UserProgress.js'
import auth from '../middleware/auth.js'
import { updateStreakForUser } from '../utils/streakHelper.js'
import { translateQuiz } from '../utils/translator.js'
import { getUserDifficultyLevel, filterQuestionsByDifficulty } from '../utils/difficultyAdapter.js'

const router = express.Router()

// GET /api/quiz/:contentId - Get quiz questions (without answers)
router.get('/:contentId', auth, async (req, res) => {
  try {
    const { lang = 'en' } = req.query
    const userId = req.user.id
    const contentId = req.params.contentId
    
    const content = await Content.findById(contentId)
    if (!content) {
      return res.status(404).json({ error: 'Content not found' })
    }

    // Determine user's difficulty level based on previous performance
    const targetDifficulty = await getUserDifficultyLevel(userId, contentId)
    
    // Filter questions by difficulty
    const adaptedQuestions = filterQuestionsByDifficulty(content.quiz, targetDifficulty)
    
    const quiz = adaptedQuestions.map(q => ({
      question: q.question,
      options: q.options,
      difficulty: q.difficulty
    }))

    const translatedQuiz = await translateQuiz(quiz, lang)
    res.json(translatedQuiz)
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

// POST /api/quiz/submit - Submit quiz answers
router.post('/submit', auth, async (req, res) => {
  try {
    const { contentId, answers } = req.body
    const userId = req.user.id

    const content = await Content.findById(contentId)
    if (!content) {
      return res.status(404).json({ error: 'Content not found' })
    }

    let score = 0
    const total = content.quiz.length

    content.quiz.forEach((question, index) => {
      if (answers[index] === question.answer) {
        score++
      }
    })

    // Save quiz result
    const quizResult = new QuizResult({
      userId,
      contentId,
      score,
      total,
      answers
    })
    await quizResult.save()

    // Update user progress
    let progress = await UserProgress.findOne({ userId, contentId })
    if (!progress) {
      progress = new UserProgress({ userId, contentId })
    }
    
    progress.score = score
    progress.completed = true
    progress.lastAccessed = new Date()
    await progress.save()

    // Update streak
    await updateStreakForUser(userId)

    res.json({ score, total })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

export default router