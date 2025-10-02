import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const auth = async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '')
  
  if (!token) {
    return res.status(401).json({ error: 'Invalid token' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.userId)
    if (!user) {
      return res.status(401).json({ error: 'Invalid token' })
    }
    req.user = { id: user._id, isAdmin: user.isAdmin }
    next()
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
}

export default auth