const mongoose = require('mongoose')

const parameter = new mongoose.Schema({ label: String, value: Number }, { _id: false })

const calculatorSchema = new mongoose.Schema({
  type: { type: String, required: true },
  name: { type: String, required: true },
  parameters: {
    price: parameter,
    down: parameter,
    initial: parameter,
    monthly: parameter,
    years: parameter,
    rate: parameter
  }
})

module.exports = mongoose.model('Calculator', calculatorSchema)
