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
    }
  ]

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Achievements</h2>
      <div className="flex gap-4">
        {badges.map(badge => (
          <div
            key={badge.id}
            className={`flex flex-col items-center p-4 rounded-lg border-2 transition-all ${
              badge.earned
                ? 'border-yellow-400 bg-yellow-50'
                : 'border-gray-200 bg-gray-50 opacity-50'
            }`}
            title={badge.earned ? badge.title : 'Locked'}
          >
            <span className="text-2xl mb-2">{badge.emoji}</span>
            <span className={`text-sm font-medium ${
              badge.earned ? 'text-gray-900' : 'text-gray-500'
            }`}>
              {badge.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Badges