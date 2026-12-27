// Запросы с префиксом /api Next.js передаёт серверу Express.
export const endpoints = {
  calculators: '/api/calculators',
  calculations: '/api/calculations',
  login: '/api/admin/login',
  logout: '/api/admin/logout',
  me: '/api/admin/me',
  history: '/api/admin/history',
  exportCSV: '/api/admin/history.csv',
  adminCalculators: '/api/admin/calculators'
}
