import express from 'express'
import Content from '../models/Content.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// GET /api/content - List all contents
router.get('/', async (req, res) => {
  try {
    const contents = await Content.find({}, 'title description')
    res.json(contents)
  } catch (error) {
    console.error('Content fetch error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/content/:id - Get full content with quiz
router.get('/:id', async (req, res) => {
  try {
    const content = await Content.findById(req.params.id)
    if (!content) {
      return res.status(404).json({ error: 'Content not found' })
    }
    
    res.json(content)
  } catch (error) {
    console.error('Content detail fetch error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// POST /api/content - Create content (admin only)
router.post('/', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ error: 'Admin access required' })
    }

    const { title, description, body, quiz } = req.body
    const content = new Content({ title, description, body, quiz })
    await content.save()
    
    res.status(201).json(content)
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

export default router