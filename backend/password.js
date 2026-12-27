const { readFileSync } = require('node:fs')
const mongoose = require('mongoose')
const Admin = require('./models/admin')
const connectToDatabase = require('./database/connect')

async function changePassword() {
  const password = readFileSync(0, 'utf8')
  if (password.length < 10 || password.length > 150) {
    console.error('Пароль должен содержать от 10 до 150 символов.')
    process.exitCode = 1
    return
  }

  await connectToDatabase()
  const hash = await Admin.hashPassword(password)
  await Admin.updateOne(
    { _id: 'admin' },
    { $set: { hash }, $unset: { salt: 1, sessionId: 1 } },
    { upsert: true }
  )
  console.log('Пароль установлен.')
}

changePassword()
  .catch(() => {
    console.error('Не удалось установить пароль. Проверьте подключение к MongoDB.')
    process.exitCode = 1
  })
  .finally(() => mongoose.disconnect())
