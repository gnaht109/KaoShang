const jwt = require('jsonwebtoken')

const authenticate = (req, res, next) => {
  const token = req.cookies.token
  if (!token) {
    const err = new Error('Unauthorized')
    err.status = 401
    return next(err)
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch {
    const err = new Error('Invalid token')
    err.status = 401
    next(err)
  }
}

const adminOnly = (req, res, next) => {
  if (!req.user.isAdmin) {
    const err = new Error('Forbidden')
    err.status = 403
    return next(err)
  }
  next()
}

module.exports = { authenticate, adminOnly }