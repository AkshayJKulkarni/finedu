// In-memory storage for demo when MongoDB is not available
export const users = []
export const contents = [
  {
    _id: '1',
    title: 'Budgeting Basics',
    description: 'Learn the fundamentals of personal budgeting',
    body: 'Budgeting is the process of creating a plan to spend your money. This spending plan is called a budget. Creating this spending plan allows you to determine in advance whether you will have enough money to do the things you need to do or would like to do.',
    quiz: [
      {
        question: 'What is the 50/30/20 rule?',
        options: ['Budget rule', 'Tax rule', 'Investment rule', 'Savings rule'],
        answer: 0,
        difficulty: 'easy'
      },
      {
        question: 'What percentage goes to needs in 50/30/20 rule?',
        options: ['30%', '50%', '20%', '40%'],
        answer: 1,
        difficulty: 'medium'
      }
    ]
  },
  {
    _id: '2',
    title: 'Digital Payments',
    description: 'Understanding UPI and digital payment systems',
    body: 'Digital payments have revolutionized how we handle money. UPI (Unified Payments Interface) allows instant money transfers between bank accounts through mobile apps.',
    quiz: [
      {
        question: 'What does UPI stand for?',
        options: ['Universal Payment Interface', 'Unified Payments Interface', 'United Payment Interface', 'Unique Payment Interface'],
        answer: 1,
        difficulty: 'easy'
      }
    ]
  }
]
export const progress = []
export const quizResults = []