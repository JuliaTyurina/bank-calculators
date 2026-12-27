function money(value) {
  return Math.round(value * 100) / 100
}

function loan({ price, down = 0, rate, years }) {
  // Считаем кредит в копейках, чтобы не потерять половину копейки при делении.
  const principal = Math.round(price * 100) - Math.round(down * 100)
  if (principal <= 0) throw new Error('Взнос должен быть меньше стоимости.')
  const months = years * 12
  const monthlyRate = rate / 1200
  let payment = principal / months
  let income = (principal * 2.5) / months
  let total = principal

  if (monthlyRate > 0) {
    // Знаменатель аннуитета 1 − (1 + monthlyRate) ** (−months).
    // log1p и expm1 сохраняют точность при маленьких ставках.
    const denominator = -Math.expm1(-months * Math.log1p(monthlyRate))
    payment = (principal * monthlyRate) / denominator
    income = payment * 2.5
    total = payment * months
  }

  return {
    payment: Math.round(payment) / 100,
    principal: principal / 100,
    interest: Math.round(total - principal) / 100,
    total: Math.round(total) / 100,
    income: Math.round(income) / 100
  }
}

function pension({ initial, monthly, rate, years }) {
  if (!initial && !monthly) throw new Error('Укажите начальную сумму или ежемесячный взнос.')
  let balance = initial
  for (let month = 1; month <= years * 12; month++) {
    balance += (balance * rate) / 1200
    balance += monthly
  }
  if (balance > 1e13) throw new Error('Слишком большая сумма. Уменьшите срок, ставку или взносы.')
  const contributions = initial + monthly * years * 12
  return {
    balance: money(balance),
    contributions: money(contributions),
    earnings: money(balance - contributions)
  }
}

export function calculate(type, values) {
  return type === 'pension' ? pension(values) : loan(values)
}
