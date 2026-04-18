import { useState, useEffect } from 'react'

export default function useQuote() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const randomId = Math.floor(Math.random() * 100) + 1

    fetch(`https://dummyjson.com/quotes/${randomId}`)
      .then(res => res.json())
      .then(data => {
        setQuote({ text: data.quote, author: data.author })
        setLoading(false)
      })
      .catch(() => {
        setError('Could not load quote.')
        setLoading(false)
      })
  }, [])

  return { quote, loading, error }
}