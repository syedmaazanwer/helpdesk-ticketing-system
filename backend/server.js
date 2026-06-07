const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const dotenv = require('dotenv')
const path = require('path')

dotenv.config()

const app = express()
const port = process.env.PORT || 5001

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: false }))
app.use(cors())

app.use('/public', express.static(path.join(__dirname, '..', 'public')))

// Health
app.get('/api/health', (req, res) => {
  res.json({ status: 'HelpDeskPro backend is running' })
})

// Routes
const Tickets = require('./routes/Tickets')
// Users auth routes are optional; keep unmounted for now unless converted.

app.use('/api/tickets', Tickets)

app.listen(port, function () {
  console.log('Server is running on port: ' + port)
})
