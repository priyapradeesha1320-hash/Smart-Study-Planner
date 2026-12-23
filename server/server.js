import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import connectDatabase from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import sessionRoutes from './routes/sessionRoutes.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 5000

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.json({ message: 'Smart Study Planner API is running' })
})

app.use('/api/auth', authRoutes)
app.use('/api/sessions', sessionRoutes)

app.use((error, _request, response, _next) => {
  console.error(error)
  const status =
    error.name === 'ValidationError'
      ? 400
      : error.code === 11000
        ? 409
        : error.status || 500
  response.status(status).json({
    message: error.message || 'Something went wrong',
  })
})

connectDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`)
    })
  })
  .catch((error) => {
    console.error('Database connection failed:', error.message)
    process.exit(1)
  })
