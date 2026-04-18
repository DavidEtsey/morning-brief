import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import QuoteWidget from '../components/QuoteWidget'
import WeatherWidget from '../components/WeatherWidget'
import NewsWidget from '../components/NewsWidget'
import TasksWidget from '../components/TasksWidget'


function getTimeData() {
  const now = new Date()
  const hour = now.getHours()
  const settings = JSON.parse(localStorage.getItem('morning-brief-settings') || '{}')
  const name = settings.name ? `, ${settings.name}` : ''

  const period =
    hour < 5  ? 'night' :
    hour < 12 ? 'morning' :
    hour < 17 ? 'afternoon' : 'evening'

  const greetings = {
    night:     { text: `Good night${name}`,      emoji: '🌙' },
    morning:   { text: `Good morning${name}`,    emoji: '🌤️' },
    afternoon: { text: `Good afternoon${name}`,  emoji: '☀️' },
    evening:   { text: `Good evening${name}`,    emoji: '🌇' },
  }

  return {
    period,
    greeting: greetings[period],
    time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    date: now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
  }
}

export default function Dashboard() {
  const [timeData, setTimeData] = useState(getTimeData)
  const [prevPeriod, setPrevPeriod] = useState(timeData.period)
  const settings = JSON.parse(localStorage.getItem('morning-brief-settings') || '{}')
  const widgets = settings.widgets || { weather: true, quote: true, news: true, tasks: true }


  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      const next = getTimeData()
      if (next.period !== prevPeriod) setPrevPeriod(next.period)
      setTimeData(next)
    }, 1000)
    return () => clearInterval(interval)
  }, [prevPeriod])

  const { greeting, time, date, period } = timeData

  return (
    <div className="flex flex-col gap-6">

      {/* Hero header */}
      <AnimatePresence mode="wait">
        <motion.div
          key={period}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="rounded-2xl p-6 flex flex-col gap-2"
          style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)' }}
        >
          

          <div className="flex items-start justify-between gap-4 pt-1 mt-5">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <motion.span
                  key={greeting.emoji}
                  initial={{ rotate: -20, scale: 0.5 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  style={{ fontSize: 28, lineHeight: 1 }}
                >
                  {greeting.emoji}
                </motion.span>
                <h1 className="text-4xl font-semibold font-sans text-gray-900 dark:text-black-100 tracking-in-expand">
                  {greeting.text}!
                </h1>
              </div>
              <p className="text-sm text-black-400">{date}</p>
            </div>

            {/* Live clock */}
            <div className="flex flex-col items-end flex-shrink-0">
              <motion.p
                key={time}
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 1 }}
                className="text-3xl font-semibold tabular-nums text-gray-900 dark:text-black-100 tracking-tight"
              >
                {time}
              </motion.p>
              <p className="text-xs text-black-400 mt-0.5">local time</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Widget grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {widgets.weather && <WeatherWidget />}
        {widgets.quote   && <QuoteWidget />}
        {widgets.news    && <NewsWidget />}
        {widgets.tasks   && <TasksWidget />}
      </div>
    </div>
  )
}