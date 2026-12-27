const mongoose = require('mongoose')
const { randomUUID } = require('node:crypto')

// Снимок расчёта не изменится, если администратор позже отредактирует калькулятор.
const calculationSchema = new mongoose.Schema({
  name: String,
  type: String,
  values: Object,
  labels: Object,
  result: Object,
  mailKey: { type: String, default: randomUUID, select: false },
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Calculation', calculationSchema)
