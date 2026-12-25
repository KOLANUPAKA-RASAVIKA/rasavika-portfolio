import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()
const app = express()
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {}
  if (![name, email, message].every(v => typeof v === 'string' && v.trim())) {
    return res.status(400).json({ message: 'Please provide your name, email, and message.' })
  }
  // Demo endpoint: connect an email service or database before production use.
  console.log('Portfolio contact:', { name: name.trim(), email: email.trim(), message: message.trim() })
  return res.status(201).json({ message: 'Message received.' })
})

const port = process.env.PORT || 5000
app.listen(port, () => console.log(`Portfolio API running on port ${port}`))
