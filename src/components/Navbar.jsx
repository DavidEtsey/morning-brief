import { NavLink } from 'react-router-dom'


export default function Navbar() {
  const link = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-800'
    }`

  return (
    <nav className="fixed top-2 left-1/2 -translate-x-1/2 w-[95%] z-50 bg-white/10 backdrop-blur-lg border border-white/20 shadow-md px-6 py-2 flex items-center justify-between rounded-xl">
      <span className="font-semibold text-gray-800 tracking-tight">Morning Brief</span>
      <div className="flex gap-1 ">
        <NavLink to="/" className={link} end>Dashboard</NavLink>
        <NavLink to="/settings" className={link}>Settings</NavLink>
        <NavLink to="/about" className={link}>About</NavLink>
      </div>
    </nav>
  )
}
