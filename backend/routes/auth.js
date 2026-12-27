const authRouter = require('express').Router()
const { rateLimit } = require('express-rate-limit')
const { checkPassword, startSession, checkAuth, endSession } = require('../middlewares/auth')
const { login, logout, sendMe } = require('../controllers/auth')

const loginLimit = rateLimit({
  keyGenerator: () => 'admin',
  windowMs: 60000,
  limit: 8,
  skipSuccessfulRequests: true,
  message: { error: 'Повторите вход через минуту.' }
})

authRouter.post('/admin/login', loginLimit, checkPassword, startSession, login)
authRouter.post('/admin/logout', endSession, logout)
authRouter.get('/admin/me', checkAuth, sendMe)

module.exports = authRouter
