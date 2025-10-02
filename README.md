# FINEDU - Financial Literacy Platform

[![React](https://img.shields.io/badge/React-18.0-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.0-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.0-green.svg)](https://mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> A comprehensive financial literacy platform designed to educate users on personal finance through interactive lessons, adaptive quizzes, and multilingual support.

## 🌟 Features

- **32+ Financial Topics** - Complete curriculum from budgeting basics to advanced investments
- **Multilingual Support** - Available in English, Hindi, Kannada, and Marathi
- **Adaptive Learning** - AI-powered difficulty adjustment based on user performance
- **Progress Tracking** - Comprehensive analytics with streaks and achievements
- **Interactive Quizzes** - Dynamic assessments with real-time feedback
- **Dark/Light Mode** - Modern UI with theme switching
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Data visualization for progress analytics
- **Axios** - HTTP client for API communication

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - JSON Web Token authentication
- **bcryptjs** - Password hashing and encryption

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Clone Repository
```bash
git clone https://github.com/yourusername/finedu.git
cd finedu
```

### Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Configure your MongoDB URI and JWT secret in .env
npm run dev
```

### Frontend Setup
```bash
# In a new terminal
npm install
npm run dev
```

### Database Seeding
```bash
cd server
node seedData.js
```

## 🔧 Environment Variables

Create a `.env` file in the server directory:

```env
PORT=3005
MONGODB_URI=mongodb://localhost:27017/finedu
JWT_SECRET=your_super_secret_jwt_key_here
```

## 📱 Usage

1. **Register/Login** - Create an account or sign in
2. **Browse Topics** - Explore 32+ financial literacy lessons
3. **Take Quizzes** - Test your knowledge with adaptive difficulty
4. **Track Progress** - Monitor your learning journey and achievements
5. **Switch Languages** - Learn in your preferred language

## 🏗️ Project Structure

```
finedu/
├── src/                    # Frontend source code
│   ├── components/         # Reusable UI components
│   ├── pages/             # Route-based page components
│   ├── context/           # React Context providers
│   └── lib/               # Utility functions and API client
├── server/                # Backend source code
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── middleware/        # Custom middleware
│   └── utils/             # Helper functions
└── public/                # Static assets
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Password reset

### Content
- `GET /api/content` - Get all lessons
- `GET /api/content/:id` - Get specific lesson
- `POST /api/quiz/submit` - Submit quiz answers

### User Progress
- `GET /api/dashboard` - User dashboard data
- `GET /api/progress` - User progress tracking
- `GET /api/recommend/:userId` - Personalized recommendations

## 🎯 Key Features Implementation

### Adaptive Learning Algorithm
```javascript
// Adjusts quiz difficulty based on user performance
const getDifficultyLevel = (userScore, attempts) => {
  if (userScore >= 80 && attempts >= 3) return 'hard'
  if (userScore >= 60) return 'medium'
  return 'easy'
}
```

### Multilingual Translation
```javascript
// Real-time content translation
const translateContent = async (content, targetLang) => {
  if (targetLang === 'en') return content
  // Translation logic implementation
}
```

### Progress Tracking
```javascript
// Calculates user learning progress
const calculateProgress = (completed, total) => {
  return Math.round((completed / total) * 100)
}
```

## 🌐 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Render/Heroku)
```bash
# Set environment variables
# Deploy server/ folder
```

### Database (MongoDB Atlas)
- Create cluster on MongoDB Atlas
- Update MONGODB_URI in environment variables

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨💻 Author

**Akshay J Kulkarni**
- GitHub: [@akshayjkulkarni](https://github.com/akshayjkulkarni)
- LinkedIn: [Akshay J Kulkarni](https://linkedin.com/in/akshay-j-kulkarni)
- Email: akshay.kulkarni@example.com

## 🙏 Acknowledgments

- Financial content curated from industry best practices
- UI/UX inspired by modern educational platforms
- Translation services for multilingual accessibility

---

⭐ **Star this repository if you found it helpful!**