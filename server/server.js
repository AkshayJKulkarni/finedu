import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import contentRoutes from './routes/content.js'
import progressRoutes from './routes/progress.js'
import quizRoutes from './routes/quiz.js'
import streakRoutes from './routes/streak.js'
import dashboardRoutes from './routes/dashboard.js'
import recommendRoutes from './routes/recommend.js'
import auth from './middleware/auth.js'
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3005

app.use(cors())
app.use(express.json())

// Connect to MongoDB with fallback
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.log('MongoDB connection error:', err)
    console.log('Running without database - using in-memory storage for demo')
  })

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/content', contentRoutes)
app.use('/api/progress', progressRoutes)
app.use('/api/quiz', quizRoutes)
app.use('/api/streak', streakRoutes)
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/recommend', recommendRoutes)

app.get('/api/progress/me', auth, (req, res) => {
  res.json({ quizzesTaken: 5, avgScore: 72 })
})

app.get('/api/content/topics', (req, res) => {
  res.json([
    { id: '123', title: 'Budgeting Basics', lang: 'en' },
    { id: '124', title: 'UPI & Digital Payments', lang: 'en' }
  ])
})

app.get('/api/content/topics/:id', (req, res) => {
  res.json({
    id: req.params.id,
    title: 'Budgeting Basics',
    sections: ['What is budgeting?', '50/30/20 rule'],
    questions: [
      { question: 'What is the 50/30/20 rule?', options: ['Budget rule', 'Tax rule', 'Investment rule', 'Savings rule'] },
      { question: 'What percentage goes to needs?', options: ['30%', '50%', '20%', '40%'] }
    ]
  })
})

app.post('/api/quiz/submit', auth, (req, res) => {
  res.json({ score: 80, correct: [true, false, true] })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})