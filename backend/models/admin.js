const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const { createHash, scryptSync, timingSafeEqual } = require('node:crypto')

const adminSchema = new mongoose.Schema({
  _id: String,
  hash: String,
  salt: String, // Только у паролей из прежней версии.
  sessionId: String
})

// У bcrypt есть предел в 72 байта. Сначала приводим пароль любой длины к 64 символам.
function preparePassword(password) {
  return createHash('sha256').update(password).digest('hex')
}

adminSchema.statics.hashPassword = function (password) {
  return bcrypt.hash(preparePassword(password), 12)
}

adminSchema.methods.checkPassword = function (password) {
  if (this.salt) {
    const oldHash = scryptSync(password, this.salt, 64)
    return timingSafeEqual(oldHash, Buffer.from(this.hash, 'hex'))
  }
  return bcrypt.compare(preparePassword(password), this.hash)
}

module.exports = mongoose.model('Admin', adminSchema)
