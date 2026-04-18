import { useState } from 'react'
import useNews from '../hooks/useNews'

const CATEGORIES = ['general', 'technology', 'business', 'science', 'health']

function SkeletonItem() {
  return (
    <div className="animate-pulse flex gap-3 py-3 border-b border-gray-100 last:border-0">
      <div className="flex-1 space-y-2">
        <div className="h-3 bg-gray-100 rounded w-full" />
        <div className="h-3 bg-gray-100 rounded w-2/3" />
      </div>
      <div className="w-14 h-14 bg-gray-100 rounded-lg flex-shrink-0" />
    </div>
  )
}

export default function NewsWidget() {
  const [category, setCategory] = useState('general')
  const { articles, loading, error } = useNews(category)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col gap-4 col-span-full">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs font-medium uppercase tracking-widest text-gray-400">
          Top headlines
        </span>
        <div className="flex gap-1 flex-wrap">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`text-xs px-3 py-1 rounded-full border transition-colors capitalize ${
                category === cat
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'border-gray-200 text-gray-500 hover:border-gray-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="divide-y divide-gray-100">
        {loading
          ? Array.from({ length: 5 }).map((_, i) => <SkeletonItem key={i} />)
          : articles.map((article, i) => (
                <a
                key={i}
                href={article.url}
                target="_blank"
                rel="noreferrer"
                className="flex gap-3 py-3 hover:bg-gray-50 rounded-lg px-1 -mx-1 transition-colors group"
                >
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800 leading-snug line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {article?.title || "No title available"}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {article?.source?.name || "Source not available"}
                  </p>
                </div>
                {article.urlToImage && (
                  <img
                    src={article.urlToImage}
                    alt=""
                    className="w-14 h-14 object-cover rounded-lg flex-shrink-0"
                    onError={e => e.target.style.display = 'none'}
                  />
                )}
              </a>
            ))
        }
      </div>
    </div>
  )
}