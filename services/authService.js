const User = require('../models/User')
const jwt = require('jsonwebtoken')

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, isAdmin: user.isAdmin },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )
}

const register = async ({ username, fullname, password }) => {
  const existing = await User.findOne({ username })
  if (existing) {
    const err = new Error('Username already taken')
    err.status = 400
    throw err
  }

  const user = await User.create({ username, fullname, password })
  return generateToken(user)
}

const login = async ({ username, password }) => {
  const user = await User.findOne({ username })
  if (!user) {
    const err = new Error('Invalid credentials')
    err.status = 401
    throw err
  }

  const isMatch = await user.comparePassword(password)
  if (!isMatch) {
    const err = new Error('Invalid credentials')
    err.status = 401
    throw err
  }

  return generateToken(user)
}

module.exports = { register, login }