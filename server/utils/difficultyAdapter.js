import QuizResult from '../models/QuizResult.js'

export const getUserDifficultyLevel = async (userId, contentId) => {
  try {
    // Get user's previous quiz results for this content
    const previousResults = await QuizResult.find({ userId, contentId })
      .sort({ submittedAt: -1 })
      .limit(3) // Look at last 3 attempts

    if (previousResults.length === 0) {
      return 'easy' // Start with easy for new users
    }

    // Calculate average score from recent attempts
    const totalScore = previousResults.reduce((sum, result) => 
      sum + (result.score / result.total * 100), 0)
    const averageScore = totalScore / previousResults.length

    // Determine difficulty based on performance
    if (averageScore < 50) {
      return 'easy'
    } else if (averageScore <= 80) {
      return 'medium'
    } else {
      return 'hard'
    }
  } catch (error) {
    console.error('Error determining difficulty:', error)
    return 'medium' // Default fallback
  }
}

export const filterQuestionsByDifficulty = (questions, targetDifficulty) => {
  // Get questions of target difficulty first
  const targetQuestions = questions.filter(q => q.difficulty === targetDifficulty)
  
  // If not enough questions of target difficulty, mix with adjacent levels
  if (targetQuestions.length < 3) {
    let mixedQuestions = [...targetQuestions]
    
    if (targetDifficulty === 'easy') {
      mixedQuestions = mixedQuestions.concat(
        questions.filter(q => q.difficulty === 'medium').slice(0, 5 - targetQuestions.length)
      )
    } else if (targetDifficulty === 'medium') {
      const easyQuestions = questions.filter(q => q.difficulty === 'easy')
      const hardQuestions = questions.filter(q => q.difficulty === 'hard')
      mixedQuestions = mixedQuestions.concat(
        [...easyQuestions, ...hardQuestions].slice(0, 5 - targetQuestions.length)
      )
    } else { // hard
      mixedQuestions = mixedQuestions.concat(
        questions.filter(q => q.difficulty === 'medium').slice(0, 5 - targetQuestions.length)
      )
    }
    
    return mixedQuestions.slice(0, 5) // Limit to 5 questions max
  }
  
  return targetQuestions.slice(0, 5) // Return up to 5 questions of target difficulty
}