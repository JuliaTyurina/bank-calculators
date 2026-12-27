const calculatorsRouter = require('express').Router()
const { checkAuth } = require('../middlewares/auth')
const {
  findAllCalculators,
  validateCalculator,
  createCalculator,
  updateCalculator,
  deleteCalculator
} = require('../middlewares/calculators')
const {
  sendAllCalculators,
  sendCalculatorCreated,
  sendCalculatorUpdated,
  sendCalculatorDeleted
} = require('../controllers/calculators')

calculatorsRouter.get('/calculators', findAllCalculators, sendAllCalculators)
calculatorsRouter.post(
  '/admin/calculators',
  checkAuth,
  validateCalculator,
  createCalculator,
  sendCalculatorCreated
)
calculatorsRouter.put(
  '/admin/calculators/:id',
  checkAuth,
  validateCalculator,
  updateCalculator,
  sendCalculatorUpdated
)
calculatorsRouter.delete('/admin/calculators/:id', checkAuth, deleteCalculator, sendCalculatorDeleted)

module.exports = calculatorsRouter
