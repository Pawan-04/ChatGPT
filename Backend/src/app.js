const express = require('express')
const authRouter = require('./routes/auth.routes')
const cookieParser = require('cookie-parser')
const chatRoutes = require('./routes/chat.routes')


const app = express();


// middleware
app.use(cookieParser())
app.use(express.json())


// using routes
app.use('/api/auth',authRouter)
app.use('/api/chat',chatRoutes)




module.exports  = app