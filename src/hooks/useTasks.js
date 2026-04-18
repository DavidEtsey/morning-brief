import { useState, useEffect } from 'react'

const STORAGE_KEY = 'morning-brief-tasks'

export default function useTasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : [
        { id: 1, text: 'Review morning brief', done: false },
        { id: 2, text: 'Check emails', done: false },
      ]
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text) => {
    if (!text.trim()) return
    setTasks(prev => [...prev, { id: Date.now(), text: text.trim(), done: false }])
  }

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, done: !t.done } : t)
    )
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return { tasks, addTask, toggleTask, deleteTask }
}