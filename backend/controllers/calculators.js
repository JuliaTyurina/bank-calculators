const { preview } = require('../mail')

function sendAllCalculators(req, res) {
  res.json({ calculators: req.calculators, preview })
}

function sendCalculatorCreated(req, res) {
  res.status(201).json(req.calculator)
}

function sendCalculatorUpdated(req, res) {
  res.json(req.calculator)
}

function sendCalculatorDeleted(req, res) {
  res.json({ ok: true })
}

module.exports = {
  sendAllCalculators,
  sendCalculatorCreated,
  sendCalculatorUpdated,
  sendCalculatorDeleted
}
