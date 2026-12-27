const express = require('express')
const bodyParser = require('body-parser')
const cookieParser = require('cookie-parser')
const connectToDatabase = require('./database/connect')
const seed = require('./database/seed')
const apiRouter = require('./routes/apiRouter')

const app = express()
app.disable('x-powered-by')
app.use(cookieParser())
app.use(bodyParser.json({ limit: '16kb' }))
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store')
  if (req.method !== 'GET' && (!req.is('application/json') || !req.body)) {
    return res.status(400).json({ error: 'Ожидается JSON.' })
  }
  next()
})
app.use(apiRouter)
app.use((req, res) => res.status(404).json({ error: 'Маршрут не найден.' }))
app.use((error, req, res, next) => {
  if (error.name === 'CastError' || error.name === 'ValidationError' || error.status === 400) {
    return res.status(400).json({ error: 'Проверьте данные запроса.' })
  }
  if (error.status === 413) return res.status(413).json({ error: 'Слишком большой запрос.' })
  res.status(500).json({ error: 'Ошибка сервера. Проверьте подключение к базе данных.' })
})

async function start() {
  const port = Number(process.env.API_PORT || 4309)
  await connectToDatabase()
  await seed()
  app.listen(port, '127.0.0.1', (error) => {
    if (error) {
      console.error('Не удалось запустить API. Проверьте API_PORT и доступность порта.')
      process.exit(1)
    }
    console.log(`Мера · API http://127.0.0.1:${port}/api`)
  })
}

if (require.main === module) {
  start().catch(() => {
    console.error('Не удалось запустить API. Проверьте DB_PORT и запустите npm run db.')
    process.exit(1)
  })
}

module.exports = app
