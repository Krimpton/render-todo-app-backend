import { Router } from 'express'

type Task = { id: number; text: string; done: boolean }

const router = Router()

let nextId = 1
const tasks: Task[] = [
  { id: nextId++, text: 'Example task', done: false },
]

router.get('/', (req, res) => {
  res.json(tasks)
})

router.post('/', (req, res) => {
  const { text } = req.body as { text?: string }
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'text is required' })
  }
  const t: Task = { id: nextId++, text, done: false }
  tasks.push(t)
  res.status(201).json(t)
})

router.post('/:id/toggle', (req, res) => {
  const id = Number(req.params.id)
  const task = tasks.find((t) => t.id === id)
  if (!task) return res.status(404).json({ error: 'not found' })
  task.done = !task.done
  res.json(task)
})

export default router

