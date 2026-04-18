
const STACK = [
  { name: 'React 18',       desc: 'UI framework',              href: 'https://react.dev' },
  { name: 'Vite',           desc: 'Build tool',                href: 'https://vitejs.dev' },
  { name: 'React Router v6',desc: 'Client-side routing',       href: 'https://reactrouter.com' },
  { name: 'Tailwind CSS',   desc: 'Utility-first styling',     href: 'https://tailwindcss.com' },
  { name: 'Framer Motion',  desc: 'Animations',                href: 'https://www.framer.com/motion' },
  { name: 'OpenWeatherMap', desc: 'Weather API',               href: 'https://openweathermap.org/api' },
  { name: 'NewsAPI',        desc: 'Headlines API',             href: 'https://newsapi.org' },
  { name: 'Quotable',       desc: 'Quotes API',                href: 'https://quotable.io' },
]

export default function About() {
  return (
    <div className="max-w-lg flex flex-col gap-8 mt-7">
      <div>
        <h1 className="text-4xl font-semibold text-gray-900 tracking-in-expand">About</h1>
        <p className="text-sm text-gray-400 mt-1">Morning Brief — built with React</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-4">
        <p className="text-sm text-gray-600 leading-relaxed">
          Morning Brief is a personal dashboard that surfaces your weather,
          top headlines, a daily quote, and your tasks — all in one place.
          Built as a React learning project covering hooks, routing, API
          integration, and animations.
        </p>

        <div className="pt-2 border-t border-gray-100">
          <p className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-3">
            Built with
          </p>
          <div className="flex flex-col gap-1">
            {STACK.map(item => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-gray-50 transition-colors group"
              >
                <span className="text-sm font-medium text-gray-800 group-hover:text-indigo-600 transition-colors">
                  {item.name}
                </span>
                <span className="text-xs text-gray-400">{item.desc}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}