import { endpoints } from './config'

async function request(url, method = 'GET', body = {}) {
  const options = { method }
  if (method !== 'GET') {
    options.headers = { 'Content-Type': 'application/json' }
    options.body = JSON.stringify(body)
  }
  const response = await fetch(url, options)
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Сервер не ответил. Проверьте запуск Express.')
  }
  const data = await response.json()
  if (!response.ok) {
    const error = new Error(data.error || 'Ошибка запроса.')
    error.status = response.status
    throw error
  }
  return data
}

export function getCalculators() {
  return request(endpoints.calculators)
}

export function saveCalculation(calculatorId, values) {
  return request(endpoints.calculations, 'POST', { calculatorId, values })
}

export function sendMail(saved, email) {
  return request(`${endpoints.calculations}/${saved.id}/mail`, 'POST', { email, mailKey: saved.mailKey })
}

export function authorize(password) {
  return request(endpoints.login, 'POST', { password })
}

export function getMe() {
  return request(endpoints.me)
}

export function logout() {
  return request(endpoints.logout, 'POST')
}

export function getHistory() {
  return request(endpoints.history)
}

export function saveCalculator(item) {
  if (item._id) return request(`${endpoints.adminCalculators}/${item._id}`, 'PUT', item)
  return request(endpoints.adminCalculators, 'POST', item)
}

export function deleteCalculator(id) {
  return request(`${endpoints.adminCalculators}/${id}`, 'DELETE')
}
