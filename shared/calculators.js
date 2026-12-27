import { calculate } from './calculations.js'

const amount = (label, value, min = 0) => ({ label, value, min, max: 1e9, unit: '₽' })
const term = (value) => ({ label: 'Срок кредита', value, min: 1, max: 60, unit: 'лет' })
const percent = (value) => ({ label: 'Годовая ставка', value, min: 0, max: 100, unit: '%' })

export const templates = {
  mortgage: {
    name: 'Ипотека',
    fields: {
      price: amount('Стоимость недвижимости', 2000000, 1),
      down: amount('Первоначальный взнос', 500000),
      years: term(20),
      rate: percent(9.6)
    }
  },
  car: {
    name: 'Автокредит',
    fields: {
      price: amount('Стоимость автомобиля', 1500000, 1),
      down: amount('Первоначальный взнос', 300000),
      years: term(5),
      rate: percent(3.5)
    }
  },
  consumer: {
    name: 'Потребительский кредит',
    fields: {
      price: amount('Сумма кредита', 300000, 1),
      years: term(3),
      rate: percent(14.5)
    }
  },
  pension: {
    name: 'Пенсионные накопления',
    fields: {
      initial: amount('Начальная сумма', 100000),
      monthly: amount('Ежемесячный взнос', 5000),
      years: { ...term(20), label: 'Срок накопления' },
      rate: percent(6)
    }
  }
}

export function newCalculator(type) {
  const { name, fields } = templates[type]
  const parameters = {}
  for (const [key, field] of Object.entries(fields)) {
    parameters[key] = { label: field.label, value: field.value }
  }
  return { type, name, parameters }
}

export function defaults(calculator) {
  const values = {}
  for (const [key, field] of Object.entries(calculator.parameters)) {
    values[key] = field.value
  }
  return values
}

export function getResult(calculator, input) {
  const { type, parameters } = calculator
  const fields = templates[type].fields
  if (!input || Object.keys(input).some((key) => !Object.hasOwn(parameters, key))) {
    throw new Error('Проверьте параметры расчёта.')
  }
  const values = {}
  for (const [key, field] of Object.entries(fields)) {
    // Если поле убрали из формы, его значение закреплено по шаблону.
    const value = parameters[key] ? input[key] : field.value
    const label = parameters[key]?.label || field.label
    if (!Number.isFinite(value) || value < field.min || value > field.max) {
      throw new Error(`${label} — введите число от ${field.min} до ${field.max}.`)
    }
    if (key === 'years' && !Number.isInteger(value)) throw new Error('Укажите целое число лет.')
    if (Number(value.toFixed(2)) !== value)
      throw new Error(`${label} — максимум два знака после запятой.`)
    values[key] = value
  }
  return { values, result: calculate(type, values) }
}

export const resultLabels = {
  payment: 'Ежемесячный платёж',
  principal: 'Сумма кредита',
  interest: 'Переплата',
  total: 'Общая выплата',
  income: 'Рекомендуемый доход',
  balance: 'Сумма накоплений',
  contributions: 'Ваши взносы',
  earnings: 'Доход от процентов'
}

export function rubles(value) {
  return value.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₽'
}
