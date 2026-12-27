const calculationsRouter = require('express').Router()
const { rateLimit } = require('express-rate-limit')
const { checkAuth } = require('../middlewares/auth')
const {
  findCalculator,
  calculateResult,
  createCalculation,
  findHistory,
  findCalculationForMail,
  prepareMail
} = require('../middlewares/calculations')
const {
  sendCalculationCreated,
  sendHistory,
  sendCsv,
  sendMailStatus
} = require('../controllers/calculations')

const mailLimit = rateLimit({
  keyGenerator: () => 'mail',
  windowMs: 60000,
  limit: 5,
  message: { error: 'Повторите отправку через минуту.' }
})

calculationsRouter.post(
  '/calculations',
  findCalculator,
  calculateResult,
  createCalculation,
  sendCalculationCreated
)
calculationsRouter.post(
  '/calculations/:id/mail',
  mailLimit,
  findCalculationForMail,
  prepareMail,
  sendMailStatus
)
calculationsRouter.get('/admin/history', checkAuth, findHistory, sendHistory)
calculationsRouter.get('/admin/history.csv', checkAuth, findHistory, sendCsv)

module.exports = calculationsRouter
