import { useState } from 'react'
import { saveTask } from '../utils/taskUtils'

export default function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Finish JS project', completed: false, priority: 'High' },
    { id: 2, title: 'Read React docs', completed: true, priority: 'Medium' }
  ])
  const [input, setInput] = useState('')

  const addTask = async () => {
    if (input.trim() === '') return
    const newTask = { id: Date.now(), title: input, completed: false, priority: 'Low' }
    // simulate async save
    await saveTask(newTask)
    setTasks([...tasks, newTask])
    setInput('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  return (
    <div className="task-list">
      <div className="add-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add task title"
          aria-label="Task input"
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks.map(t => (
          <li key={t.id} onClick={() => toggleTask(t.id)} style={{ textDecoration: t.completed ? 'line-through' : 'none', cursor: 'pointer' }}>
            {t.title} {t.priority && <small className="priority">({t.priority})</small>}
          </li>
        ))}
      </ul>
    </div>
  )
}
