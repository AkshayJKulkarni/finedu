import mongoose from 'mongoose'

const quizResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  contentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Content',
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  },
  answers: [{
    type: Number,
    required: true
  }],
  submittedAt: {
    type: Date,
    default: Date.now
  }
})

export default mongoose.model('QuizResult', quizResultSchema)