const nodemailer = require('nodemailer')
const { templates, resultLabels, rubles } = require('../shared/calculators.js')

const preview = process.env.MAIL_MODE !== 'smtp'
const transport = preview
  ? nodemailer.createTransport({ jsonTransport: true })
  : nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      requireTLS: true,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    })

async function sendResult(email, calculation) {
  const { type, name, values, result } = calculation
  const lines = [name, 'Учебный расчёт по кейсу УП.09', '']
  for (const [key, value] of Object.entries(values)) {
    const field = templates[type].fields[key]
    lines.push(
      `${calculation.labels?.[key] || field.label}: ${value.toLocaleString('ru-RU')} ${field.unit}`
    )
  }
  lines.push('')
  for (const [key, value] of Object.entries(result)) {
    lines.push(`${resultLabels[key]}: ${rubles(value)}`)
  }
  const info = await transport.sendMail({
    from: preview ? 'bank@example.test' : process.env.SMTP_FROM,
    to: email,
    subject: 'Ваш расчёт — ' + name,
    text: lines.join('\n')
  })
  if (preview) return { preview: JSON.parse(info.message).text }
  return { sent: true }
}

module.exports = { sendResult, preview }
