const apiRouter = require('express').Router()
const authRouter = require('./auth')
const calculatorsRouter = require('./calculators')
const calculationsRouter = require('./calculations')

apiRouter.use('/api', authRouter)
apiRouter.use('/api', calculatorsRouter)
apiRouter.use('/api', calculationsRouter)

module.exports = apiRouter
