import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useTasks from '../hooks/useTasks'

const itemVariants = {
  hidden:  { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 400, damping: 30 } },
  exit:    { opacity: 0, x: 40, transition: { duration: 0.2 } },
}

export default function TasksWidget() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks()
  const [input, setInput] = useState('')

  const handleAdd = () => {
    addTask(input)
    setInput('')
  }

  const done = tasks.filter(t => t.done).length
  const total = tasks.length

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-widest text-gray-400">
          Tasks
        </span>
        {total > 0 && (
          <span className="text-xs text-gray-400">
            {done} / {total} done
          </span>
        )}
      </div>

      {/* Progress bar */}
      {total > 0 && (
        <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-indigo-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${Math.round((done / total) * 100)}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          />
        </div>
      )}

      {/* Task list */}
      <ul className="flex flex-col gap-1">
        <AnimatePresence initial={false}>
          {tasks.map(task => (
            <motion.li
              key={task.id}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              layout
              className="flex items-center gap-3 py-2 px-2 rounded-xl group hover:bg-gray-50 transition-colors"
            >
              <button
                onClick={() => toggleTask(task.id)}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  task.done
                    ? 'bg-indigo-500 border-indigo-500'
                    : 'border-gray-300 hover:border-indigo-400'
                }`}
              >
                <AnimatePresence>
                  {task.done && (
                    <motion.svg
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                      className="w-3 h-3 text-white"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </motion.svg>
                  )}
                </AnimatePresence>
              </button>

              <motion.span
                animate={{
                  color: task.done ? '#9ca3af' : '#1f2937',
                  textDecoration: task.done ? 'line-through' : 'none',
                }}
                transition={{ duration: 0.2 }}
                className="flex-1 text-sm"
              >
                {task.text}
              </motion.span>

              <motion.button
                initial={{ opacity: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 hover:text-red-400 text-lg leading-none"
              >
                ×
              </motion.button>
            </motion.li>
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-gray-300 text-center py-4"
          >
            No tasks yet. Add one below!
          </motion.p>
        )}
      </ul>

      {/* Input */}
      <div className="flex gap-2 pt-2 border-t border-gray-100">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="Add a task..."
          className="flex-1 text-sm bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 transition-all"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAdd}
          className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-xl hover:bg-indigo-700 transition-colors"
        >
          Add
        </motion.button>
      </div>
    </div>
  )
}