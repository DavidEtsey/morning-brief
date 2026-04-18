import { useState, useEffect } from 'react'

const API_KEY = import.meta.env.VITE_NEWS_API_KEY

export default function useNews(category = 'general') {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetch(
      `https://newsapi.org/v2/top-headlines?category=${category}&pageSize=5&language=en&apiKey=${API_KEY}`
    )
      .then(res => {
        if (!res.ok) throw new Error('News fetch failed')
        return res.json()
      })
      .then(data => {
        if (data.status !== 'ok') throw new Error(data.message)
        setArticles(data.articles.filter(a => a.title !== '[Removed]'))
        setLoading(false)
      })
      .catch(err => {
        setError('Could not load news.')
        setLoading(false)
      })
  }, [category])

  return { articles, loading, error }
}