const jwt = require('jsonwebtoken')
const { randomBytes, randomUUID } = require('node:crypto')
const Admin = require('../models/admin')

// При перезапуске локального сервера ключ меняется и требуется новый вход.
const secret = randomBytes(32)

async function checkPassword(req, res, next) {
  const admin = await Admin.findById('admin')
  if (!admin) {
    return res.status(403).json({ error: 'Задайте пароль в терминале командой npm run password.' })
  }
  const { password } = req.body
  if (typeof password !== 'string' || password.length > 150 || !(await admin.checkPassword(password))) {
    return res.status(401).json({ error: 'Неверный пароль.' })
  }
  req.admin = admin
  next()
}

async function startSession(req, res, next) {
  const sessionId = randomUUID()
  const changes = { $set: { sessionId } }
  // При первом успешном входе переносим прежний пароль на bcrypt.
  if (req.admin.salt) {
    changes.$set.hash = await Admin.hashPassword(req.body.password)
    changes.$unset = { salt: 1 }
  }
  const updated = await Admin.updateOne({ _id: 'admin', hash: req.admin.hash }, changes)
  if (!updated.matchedCount) {
    return res.status(401).json({ error: 'Пароль изменился. Войдите заново.' })
  }
  req.token = jwt.sign({ sessionId }, secret, { expiresIn: '1h' })
  next()
}

function getSessionId(req) {
  try {
    const data = jwt.verify(req.cookies['up09.jwt'], secret, { algorithms: ['HS256'] })
    return data.sessionId
  } catch {
    return null
  }
}

async function checkAuth(req, res, next) {
  const sessionId = getSessionId(req)
  if (!sessionId || !(await Admin.exists({ _id: 'admin', sessionId }))) {
    return res.status(401).json({ error: 'Войдите в панель администратора.' })
  }
  next()
}

async function endSession(req, res, next) {
  const sessionId = getSessionId(req)
  if (sessionId) {
    await Admin.updateOne({ _id: 'admin', sessionId }, { $unset: { sessionId: 1 } })
  }
  next()
}

module.exports = { checkPassword, startSession, checkAuth, endSession }
