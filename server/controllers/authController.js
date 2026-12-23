import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const createToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' })

export const register = async (request, response, next) => {
  try {
    const { name, email, password } = request.body
    if (!email) {
      return response.status(400).json({ message: 'Email is required' })
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() })

    if (existingUser) {
      return response.status(409).json({ message: 'Email already registered' })
    }

    const user = await User.create({ name, email, password })
    response.status(201).json({
      token: createToken(user._id),
      user: { id: user._id, name: user.name, email: user.email },
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (request, response, next) => {
  try {
    const { email, password } = request.body
    if (!email) {
      return response.status(400).json({ message: 'Email is required' })
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select(
      '+password',
    )

    if (!user || !(await user.comparePassword(password))) {
      return response.status(401).json({ message: 'Invalid email or password' })
    }

    response.json({
      token: createToken(user._id),
      user: { id: user._id, name: user.name, email: user.email },
    })
  } catch (error) {
    next(error)
  }
}
