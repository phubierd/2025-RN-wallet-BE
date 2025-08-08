import express from 'express'
import dotenv from 'dotenv'
import { initDB } from './config/db.js'
import rateLimiter from './middleware/rateLimiter.js'
import transactionsRoute from './route/transactionsRoute.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5001

//middleware
app.use(rateLimiter)
app.use(express.json())

//our custom simple middleware
// app.use((req, res, next) => {
//     console.log('hey we hit a req, the method is ', req.method)
//     next()
// })

// app.get('/', (req, res) => {
//     res.send('its workingaaa')
// })

app.use('/api/transactions', transactionsRoute)


initDB().then(() => {
    app.listen(PORT, () => {
        console.log('server running ????')
    })
})