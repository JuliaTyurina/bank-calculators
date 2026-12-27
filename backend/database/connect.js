const mongoose = require('mongoose')

function connectToDatabase() {
  const port = process.env.DB_PORT || 27029
  return mongoose.connect(`mongodb://127.0.0.1:${port}/up09_bank`, { serverSelectionTimeoutMS: 3000 })
}

module.exports = connectToDatabase
