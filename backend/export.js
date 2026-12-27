const { resultLabels } = require('../shared/calculators.js')

const inputs = {
  price: 'Стоимость или сумма',
  down: 'Первоначальный взнос',
  initial: 'Начальная сумма',
  monthly: 'Ежемесячный взнос',
  years: 'Срок (лет)',
  rate: 'Ставка (%)'
}
function escapeCell(value) {
  if (typeof value === 'number') return String(value).replace('.', ',')
  let text = String(value ?? '')
  if (/^\s*[=@+\-]/.test(text)) text = "'" + text
  return '"' + text.replaceAll('"', '""') + '"'
}

function csv(history) {
  const rows = [['Дата (UTC)', 'Калькулятор', ...Object.values(inputs), ...Object.values(resultLabels)]]
  for (const item of history) {
    rows.push([
      item.createdAt.toISOString(),
      item.name,
      ...Object.keys(inputs).map((key) => item.values[key]),
      ...Object.keys(resultLabels).map((key) => item.result[key])
    ])
  }
  return '\uFEFF' + rows.map((row) => row.map(escapeCell).join(';')).join('\r\n')
}

module.exports = csv
