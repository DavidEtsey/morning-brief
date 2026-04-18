import { useState } from 'react'

const DEFAULTS = { name: '', city: 'Accra' }

export default function Settings() {
  // add at the top of the component, after the form state:
const [search, setSearch] = useState('')

const sections = [
  { key: 'general',  label: 'General',  keywords: ['name', 'city', 'greeting', 'location', 'weather'] },
  { key: 'widgets',  label: 'Widgets',  keywords: ['widget', 'show', 'hide', 'dashboard', 'news', 'tasks', 'quote', 'weather'] },
]

const visible = (key) => {
  if (!search.trim()) return true
  const s = search.toLowerCase()
  const section = sections.find(sec => sec.key === key)
  return section?.keywords.some(k => k.includes(s))
}

  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem('morning-brief-settings')
      return saved ? JSON.parse(saved) : DEFAULTS
    } catch { return DEFAULTS }
  })
  const [saved, setSaved] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setSaved(false)
  }

  const handleSave = () => {
    localStorage.setItem('morning-brief-settings', JSON.stringify(form))
    setSaved(true)
  }

  return (
    <div className="max-w-lg flex flex-col gap-8 mt-7">
      <div>
        <h1 className="text-4xl font-semibold text-gray-900 tracking-in-expand">Settings</h1>
        <p className="text-sm text-gray-400 mt-1">Personalise your morning brief</p>

        {/* Search bar */}
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search settings..."
            className="w-full text-sm bg-white grey:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl pl-9 pr-4 py-2.5 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 transition-all"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 text-lg leading-none">
              ×
            </button>
          )}
        </div>

        {/* No results */}
        {sections.every(s => !visible(s.key)) && (
          <p className="text-sm text-gray-400 text-center py-6">No settings match "{search}"</p>
        )}
        
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-6">

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-widest text-gray-400">
            Your name
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Kofi"
            className="text-sm bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 transition-all"
          />
          <p className="text-xs text-gray-400">
            Used in the greeting — "Good morning, Kofi!"
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-widest text-gray-400">
            City
          </label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="e.g. Accra"
            className="text-sm bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 transition-all"
          />
          <p className="text-xs text-gray-400">
            Used by the weather widget to fetch local conditions
          </p>
        </div>

        <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
          <button
            onClick={handleSave}
            className="bg-indigo-600 text-white text-sm px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Save changes
          </button>
          {saved && (
            <span className="text-sm text-green-500">Saved!</span>
          )}
        </div>
      </div>
    </div>
  )
}