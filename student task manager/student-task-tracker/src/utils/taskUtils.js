// Step 2: Operators and Functions
export const calculateCompletion = (completed, total) => {
  // ternary operator demonstrates conditional return
  return total > 0 ? (completed / total) * 100 : 0
}

export const isHighPriority = (task) => task.priority === 'High'

// Step 3: Conditional Statements and Loops
export function filterTasks(tasks, status) {
  const filtered = []
  for (let task of tasks) {
    if (status === 'completed' && task.completed) filtered.push(task)
    else if (status === 'pending' && !task.completed) filtered.push(task)
  }
  return filtered
}

// Step 4: Objects, Arrays, Sets, Maps (exported examples)
export const exampleData = (() => {
  const task = { id: 1, title: 'Finish JS project', completed: false, priority: 'High' }
  const tasks = [
    task,
    { id: 2, title: 'Read React docs', completed: true, priority: 'Medium' }
  ]
  const priorities = new Set(tasks.map(t => t.priority))
  const taskMap = new Map(tasks.map(t => [t.id, t.title]))
  return { task, tasks, priorities, taskMap }
})()

// Step 7: Promises and Async Handling
export const saveTask = (task) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Saved task:', task)
      resolve({ success: true })
    }, 1000)
  })
}

// Step 5: DOM Manipulation & Event Handling (helper to wire up a static example)
export function initDomExample() {
  // HTML elements expected: #taskInput, #addBtn, #taskList
  const input = document.getElementById('taskInput')
  const button = document.getElementById('addBtn')
  const list = document.getElementById('taskList')
  if (!input || !button || !list) return

  button.addEventListener('click', () => {
    const li = document.createElement('li')
    li.textContent = input.value
    list.appendChild(li)
    input.value = ''
  })
}

