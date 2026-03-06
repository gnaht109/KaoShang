const authService = require('../services/authService')

const register = async (req, res, next) => {
  try {
    const token = await authService.register(req.body)
    res.cookie('token', token, { httpOnly: true })
    res.status(201).json({ success: true, token })
  } catch (err) {
    next(err)
  }
}

const login = async (req, res, next) => {
  try {
    const token = await authService.login(req.body)
    res.cookie('token', token, { httpOnly: true })
    res.status(200).json({ success: true, token })
  } catch (err) {
    next(err)
  }
}

const logout = (req, res) => {
  res.clearCookie('token')
  res.status(200).json({ success: true, message: 'Logged out' })
}

module.exports = { register, login, logout }