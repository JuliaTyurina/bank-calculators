const mongoose = require('mongoose')
const Calculator = require('../models/calculator')
const { templates, newCalculator } = require('../../shared/calculators.js')

async function seed() {
  // После первого запуска не восстанавливаем калькуляторы, которые удалил администратор.
  const settings = mongoose.connection.collection('settings')
  if (await settings.findOne({ key: 'initialized' })) return
  await Calculator.insertMany(Object.keys(templates).map(newCalculator))
  await settings.insertOne({ key: 'initialized' })
}

module.exports = seed
