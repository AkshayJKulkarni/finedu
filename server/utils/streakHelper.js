import User from '../models/User.js'

export const updateStreakForUser = async (userId) => {
  try {
    const user = await User.findById(userId)
    if (!user) return null

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const lastActive = user.lastActiveDate ? new Date(user.lastActiveDate) : null
    if (lastActive) {
      lastActive.setHours(0, 0, 0, 0)
    }

    // If already active today, no change
    if (lastActive && lastActive.getTime() === today.getTime()) {
      return { streak: user.streak, longestStreak: user.longestStreak }
    }

    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    // If last active was yesterday, increment streak
    if (lastActive && lastActive.getTime() === yesterday.getTime()) {
      user.streak += 1
    } else {
      // Reset streak to 1
      user.streak = 1
    }

    // Update longest streak if current is higher
    if (user.streak > user.longestStreak) {
      user.longestStreak = user.streak
    }

    user.lastActiveDate = today
    await user.save()

    return { streak: user.streak, longestStreak: user.longestStreak }
  } catch (error) {
    console.error('Error updating streak:', error)
    return null
  }
}