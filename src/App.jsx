import { BrowserRouter as Router,Route,Routes } from "react-router-dom"
import Navbar from './components/Navbar'
import Layout from "./pages/Layout"
import About from './pages/About'
import { useState, useEffect } from 'react'
import Loader from './components/Loader.jsx'



export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000) // simulate loading for 2 seconds

    return () => clearTimeout(timer)
  }, [])


  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900  "
       style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')"
      }}
      >
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 py-8">
            <Layout />
            <Routes>
              <Route path="/about" element={loading ? <Loader /> : <About />} />
            </Routes>
        </main> 
      </div>
    </Router>
  ) 
}