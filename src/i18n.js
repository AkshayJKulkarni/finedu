import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

const resources = {
  en: {
    translation: {
      "login": "Login",
      "register": "Register",
      "dashboard": "Dashboard",
      "logout": "Logout",
      "name": "Name",
      "email": "Email",
      "password": "Password",
      "startQuiz": "Start Quiz",
      "alreadyAccount": "Already have an account? Login",
      "noAccount": "Don't have an account? Register",
      "loginFailed": "Login failed",
      "registrationFailed": "Registration failed",
      "welcomeDashboard": "Welcome to your Dashboard",
      "learningTopics": "Learning Topics",
      "backToTopics": "← Back to Topics",
      "quizComplete": "Quiz Complete!",
      "retryQuiz": "Retry Quiz",
      "yourProgress": "Your Progress",
      "quizzesTaken": "Quizzes Taken",
      "avgScore": "Average Score",
      "greatJob": "Great job! You're improving 🚀",
      "keepPracticing": "Keep practicing 💡"
    }
  },
  hi: {
    translation: {
      "login": "लॉगिन",
      "register": "रजिस्टर",
      "dashboard": "डैशबोर्ड",
      "logout": "लॉगआउट",
      "name": "नाम",
      "email": "ईमेल",
      "password": "पासवर्ड",
      "startQuiz": "क्विज़ शुरू करें",
      "alreadyAccount": "पहले से खाता है? लॉगिन करें",
      "noAccount": "खाता नहीं है? रजिस्टर करें",
      "loginFailed": "लॉगिन असफल",
      "registrationFailed": "रजिस्ट्रेशन असफल",
      "welcomeDashboard": "आपके डैशबोर्ड में आपका स्वागत है",
      "learningTopics": "सीखने के विषय",
      "backToTopics": "← विषयों पर वापस",
      "quizComplete": "क्विज़ पूरी!",
      "retryQuiz": "क्विज़ फिर से करें",
      "yourProgress": "आपकी प्रगति",
      "quizzesTaken": "क्विज़ लिए गए",
      "avgScore": "औसत स्कोर",
      "greatJob": "बहुत बढ़िया! आप सुधार रहे हैं 🚀",
      "keepPracticing": "अभ्यास जारी रखें 💡"
    }
  },
  kn: {
    translation: {
      "login": "ಲಾಗಿನ್",
      "register": "ನೋಂದಣಿ",
      "dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      "logout": "ಲಾಗ್ಔಟ್",
      "name": "ಹೆಸರು",
      "email": "ಇಮೇಲ್",
      "password": "ಪಾಸ್‌ವರ್ಡ್",
      "startQuiz": "ಕ್ವಿಜ್ ಪ್ರಾರಂಭಿಸಿ",
      "alreadyAccount": "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ? ಲಾಗಿನ್",
      "noAccount": "ಖಾತೆ ಇಲ್ಲವೇ? ನೋಂದಣಿ",
      "loginFailed": "ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ",
      "registrationFailed": "ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ",
      "welcomeDashboard": "ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಸ್ವಾಗತ",
      "learningTopics": "ಕಲಿಕೆಯ ವಿಷಯಗಳು",
      "backToTopics": "← ವಿಷಯಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
      "quizComplete": "ಕ್ವಿಜ್ ಪೂರ್ಣಗೊಂಡಿದೆ!",
      "retryQuiz": "ಕ್ವಿಜ್ ಮರುಪ್ರಯತ್ನಿಸಿ",
      "yourProgress": "ನಿಮ್ಮ ಪ್ರಗತಿ",
      "quizzesTaken": "ತೆಗೆದುಕೊಂಡ ಕ್ವಿಜ್‌ಗಳು",
      "avgScore": "ಸರಾಸರಿ ಸ್ಕೋರ್",
      "greatJob": "ಅದ್ಭುತ! ನೀವು ಸುಧಾರಿಸುತ್ತಿದ್ದೀರಿ 🚀",
      "keepPracticing": "ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ 💡"
    }
  },
  mr: {
    translation: {
      "login": "लॉगिन",
      "register": "नोंदणी",
      "dashboard": "डॅशबोर्ड",
      "logout": "लॉगआउट",
      "name": "नाव",
      "email": "ईमेल",
      "password": "पासवर्ड",
      "startQuiz": "क्विझ सुरू करा",
      "alreadyAccount": "आधीच खाते आहे? लॉगिन करा",
      "noAccount": "खाते नाही? नोंदणी करा",
      "loginFailed": "लॉगिन अयशस्वी",
      "registrationFailed": "नोंदणी अयशस्वी",
      "welcomeDashboard": "तुमच्या डॅशबोर्डवर स्वागत",
      "learningTopics": "शिकण्याचे विषय",
      "backToTopics": "← विषयांकडे परत",
      "quizComplete": "क्विझ पूर्ण!",
      "retryQuiz": "क्विझ पुन्हा करा",
      "yourProgress": "तुमची प्रगती",
      "quizzesTaken": "घेतलेल्या क्विझ",
      "avgScore": "सरासरी स्कोअर",
      "greatJob": "छान! तुम्ही सुधारत आहात 🚀",
      "keepPracticing": "सराव चालू ठेवा 💡"
    }
  }
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    },
    interpolation: {
      escapeValue: false
    }
  })

export default i18n