const Calculator = require('../models/calculator')
const { templates, defaults, getResult } = require('../../shared/calculators.js')

async function findAllCalculators(req, res, next) {
  req.calculators = await Calculator.find().sort({ _id: 1 })
  next()
}

function validText(text) {
  return typeof text === 'string' && text.trim().length > 0 && text.length <= 45 && !/[\r\n]/.test(text)
}

function validateCalculator(req, res, next) {
  const { name, type, parameters } = req.body
  if (
    !validText(name) ||
    typeof type !== 'string' ||
    !Object.hasOwn(templates, type) ||
    !parameters ||
    typeof parameters !== 'object' ||
    !Object.keys(parameters).length
  ) {
    return res.status(400).json({ error: 'Задайте название, тип и хотя бы один параметр.' })
  }

  const calculator = { name: name.trim(), type, parameters: {} }
  for (const [key, field] of Object.entries(parameters)) {
    if (!Object.hasOwn(templates[type].fields, key) || !validText(field?.label)) {
      return res.status(400).json({ error: 'Проверьте название параметра.' })
    }
    calculator.parameters[key] = { label: field.label.trim(), value: field.value }
  }

  // Проверяем, что при открытии формы получится корректный результат.
  try {
    getResult(calculator, defaults(calculator))
  } catch (error) {
    return res.status(400).json({ error: error.message })
  }
  req.calculator = calculator
  next()
}

async function createCalculator(req, res, next) {
  req.calculator = await Calculator.create(req.calculator)
  next()
}

async function updateCalculator(req, res, next) {
  req.calculator = await Calculator.findByIdAndUpdate(req.params.id, req.calculator, {
    returnDocument: 'after'
  })
  if (!req.calculator) return res.status(404).json({ error: 'Калькулятор не найден.' })
  next()
}

async function deleteCalculator(req, res, next) {
  const removed = await Calculator.findByIdAndDelete(req.params.id)
  if (!removed) return res.status(404).json({ error: 'Калькулятор не найден.' })
  next()
}

module.exports = {
  findAllCalculators,
  validateCalculator,
  createCalculator,
  updateCalculator,
  deleteCalculator
}
