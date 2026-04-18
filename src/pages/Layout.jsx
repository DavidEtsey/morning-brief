import { useState, useEffect } from "react"
import { useLocation, Routes, Route } from "react-router-dom"
import Loader from "../components/Loader"
import Settings from "./Settings"
import Dashboard from "./Dashboard"

function Layout() {
  const location = useLocation()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)

    const timer = setTimeout(() => {
      setLoading(false)
    }, 400) // small delay for smooth effect

    return () => clearTimeout(timer)
  }, [location.pathname])

  return (
    <>
      {/* Loader overlay */}
      {loading && (
        <div className="fixed inset-0 z-[999] bg-black/30 flex items-center justify-center">
          <Loader />
        </div>
      )}

      {/* Page content (still visible but disabled while loading) */}
      <div className={loading ? "opacity-40 pointer-events-none transition-all" : ""}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </>
  )
}

export default Layout