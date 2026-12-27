const csv = require('../export')

function sendCalculationCreated(req, res) {
  const { id, mailKey, result } = req.calculation
  res.status(201).json({ id, mailKey, result })
}

function sendHistory(req, res) {
  res.json(req.history)
}

function sendCsv(req, res) {
  res.attachment('calculations.csv').type('text/csv').send(csv(req.history))
}

function sendMailStatus(req, res) {
  res.json(req.mail)
}

module.exports = { sendCalculationCreated, sendHistory, sendCsv, sendMailStatus }
