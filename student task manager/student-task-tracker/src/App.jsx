import React from 'react'
import TaskList from './components/TaskList'
import './styles.css'

export default function App() {
  return (
    <div className="app">
      <div style={{ background: '#0b74de', color: 'white', padding: '8px', borderRadius: 4, marginBottom: 12 }}>
        Debug: React mounted — if you see this, React is working
      </div>
      <h1>Student Task Tracker</h1>
      <TaskList />
    </div>
  )
}
