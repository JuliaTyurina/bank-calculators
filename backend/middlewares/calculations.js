const Calculator = require('../models/calculator')
const Calculation = require('../models/calculation')
const { getResult } = require('../../shared/calculators.js')
const { sendResult } = require('../mail')

async function findCalculator(req, res, next) {
  const { calculatorId } = req.body
  if (typeof calculatorId !== 'string') return res.status(400).json({ error: 'Выберите калькулятор.' })
  req.calculator = await Calculator.findById(calculatorId).lean()
  if (!req.calculator) return res.status(404).json({ error: 'Калькулятор удалён. Обновите страницу.' })
  next()
}

function calculateResult(req, res, next) {
  // Принимаем исходные параметры. Итоговые суммы вычисляем на сервере.
  try {
    req.calculation = getResult(req.calculator, req.body.values)
  } catch (error) {
    return res.status(400).json({ error: error.message })
  }
  next()
}

async function createCalculation(req, res, next) {
  const { name, type, parameters } = req.calculator
  const labels = {}
  for (const [key, field] of Object.entries(parameters)) {
    labels[key] = field.label
  }
  req.calculation = await Calculation.create({ name, type, labels, ...req.calculation })
  next()
}

async function findHistory(req, res, next) {
  req.history = await Calculation.find().sort({ createdAt: -1, _id: -1 })
  next()
}

async function findCalculationForMail(req, res, next) {
  const { email, mailKey } = req.body
  if (typeof email !== 'string' || email.length > 254 || !/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(email)) {
    return res.status(400).json({ error: 'Проверьте адрес почты.' })
  }
  if (typeof mailKey !== 'string') return res.status(403).json({ error: 'Сохраните расчёт ещё раз.' })
  req.calculation = await Calculation.findOne({ _id: req.params.id, mailKey })
  if (!req.calculation) return res.status(404).json({ error: 'Расчёт не найден.' })
  next()
}

async function prepareMail(req, res, next) {
  try {
    req.mail = await sendResult(req.body.email, req.calculation)
  } catch {
    return res.status(502).json({ error: 'Не удалось отправить письмо. Проверьте настройки почты.' })
  }
  next()
}

module.exports = {
  findCalculator,
  calculateResult,
  createCalculation,
  findHistory,
  findCalculationForMail,
  prepareMail
}
