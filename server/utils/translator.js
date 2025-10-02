import { translate } from '@vitalets/google-translate-api'

const translateText = async (text, targetLang) => {
  if (!text || targetLang === 'en') return text
  
  try {
    const result = await translate(text, { to: targetLang })
    return result.text
  } catch (error) {
    console.error('Translation error:', error)
    return text // Return original text if translation fails
  }
}

export const translateContent = async (content, lang) => {
  if (lang === 'en') return content

  try {
    const [translatedTitle, translatedDescription, translatedBody] = await Promise.all([
      translateText(content.title, lang),
      translateText(content.description, lang),
      translateText(content.body, lang)
    ])

    const translatedQuiz = await Promise.all(
      content.quiz.map(async (q) => {
        const [translatedQuestion, ...translatedOptions] = await Promise.all([
          translateText(q.question, lang),
          ...q.options.map(option => translateText(option, lang))
        ])
        
        return {
          ...q,
          question: translatedQuestion,
          options: translatedOptions
        }
      })
    )

    return {
      ...content.toObject(),
      title: translatedTitle,
      description: translatedDescription,
      body: translatedBody,
      quiz: translatedQuiz
    }
  } catch (error) {
    console.error('Content translation error:', error)
    return content
  }
}

export const translateQuiz = async (quiz, lang) => {
  if (lang === 'en') return quiz

  try {
    return await Promise.all(
      quiz.map(async (q) => {
        const [translatedQuestion, ...translatedOptions] = await Promise.all([
          translateText(q.question, lang),
          ...q.options.map(option => translateText(option, lang))
        ])
        
        return {
          question: translatedQuestion,
          options: translatedOptions
        }
      })
    )
  } catch (error) {
    console.error('Quiz translation error:', error)
    return quiz
  }
}