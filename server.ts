import express from 'express'
import cors from 'cors'
import tasksRouter from './routes/tasks/index.js'

const PORT = Number(process.env.PORT || 4000)

const app = express()
app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/tasks', tasksRouter)

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend listening on http://localhost:${PORT}`)
})


