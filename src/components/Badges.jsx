function Badges({ completedCount, currentStreak, averageScore }) {
  const badges = [
    {
      id: 'first-lesson',
      emoji: '🎉',
      title: 'First Lesson',
      earned: completedCount >= 1
    },
    {
      id: 'streak-5',
      emoji: '🔥',
      title: '5-Day Streak',
      earned: currentStreak >= 5
    },
    {
      id: 'quiz-master',
      emoji: '🏆',
      title: 'Quiz Master',
      earned: averageScore >= 80
    },
    {
      id: 'dedicated-learner',
      emoji: '📚',
      title: 'Dedicated Learner',
      earned: completedCount >= 10
    }
  ]

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 card-hover">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
          <span className="text-2xl">🏅</span>
        </div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Achievements</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {badges.map(badge => (
          <div
            key={badge.id}
            className={`group relative flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-200 ${
              badge.earned
                ? 'border-yellow-400 dark:border-yellow-500 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/30 dark:to-orange-900/30 hover:scale-105'
                : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/50 opacity-60'
            }`}
          >
            {badge.earned && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            )}
            <div className={`text-3xl mb-2 transition-transform group-hover:scale-110 ${
              badge.earned ? '' : 'grayscale'
            }`}>
              {badge.emoji}
            </div>
            <span className={`text-xs font-semibold text-center ${
              badge.earned 
                ? 'text-gray-900 dark:text-white' 
                : 'text-gray-500 dark:text-gray-400'
            }`}>
              {badge.title}
            </span>
            {!badge.earned && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/10 dark:bg-black/20 rounded-xl">
                <span className="text-xl">🔒</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Badges