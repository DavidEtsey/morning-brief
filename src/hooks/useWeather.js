import { useState, useEffect } from 'react'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// replace the CITY constant with this
const settings = JSON.parse(localStorage.getItem('morning-brief-settings') || '{}')
const CITY = settings.city || 'Accra'  

export default function useWeather() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`
    )
      .then(res => {
        if (!res.ok) throw new Error('Weather fetch failed')
        return res.json()
      })
      .then(data => {
        setWeather({
          city: data.name,
          temp: Math.round(data.main.temp),
          feels: Math.round(data.main.feels_like),
          humidity: data.main.humidity,
          description: data.weather[0].description,
          icon: data.weather[0].icon,
        })
        setLoading(false)
      })
      .catch(err => {
        setError('Could not load weather.')
        setLoading(false)
      })
  }, [])

  return { weather, loading, error }
}