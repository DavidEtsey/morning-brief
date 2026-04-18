import useQuote from '../hooks/useQuote'

export default function QuoteWidget() {
  const { quote, loading, error } = useQuote()

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col gap-3 transform transition-all duration-300 ease-in-out
            hover:-translate-y-2 hover:scale-105 hover:shadow-1.5xl">
      <span className="text-xs font-medium uppercase tracking-widest text-gray-400">
        Quote of the day
      </span>

      {loading && (
        <div className="animate-pulse space-y-2">
          <div className="h-3 bg-gray-100 rounded w-full" />
          <div className="h-3 bg-gray-100 rounded w-3/4" />
        </div>
      )}

      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}

      {quote && (
        <>
          <p className="text-gray-800 text-sm leading-relaxed italic">
            "{quote.text}"
          </p>
          <p className="text-xs text-gray-400 font-medium">— {quote.author}</p>
        </>
      )}
    </div>
  )
}