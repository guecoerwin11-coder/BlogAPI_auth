const express = require('express')
require('dotenv').config()
const mongoose = require('mongoose')
const app = express()
const auth = require('./routes/auth')
const blog = require('./routes/blog')

app.use(express.json())

mongoose.connect(process.env.MONGODB_URI, {
    tls: true,
    serverSelectionTimeoutMS: 10000
})
.then(() => console.log('mongoDb is now connected'))
.catch((err) => console.log('mongo server failed', err))


app.use('/auth', auth)  
app.use('/blog', blog)
const PORT = process.env.PORT

app.listen(PORT, ()=> {
    console.log(`server running on: http://localhost:${PORT}`)
})