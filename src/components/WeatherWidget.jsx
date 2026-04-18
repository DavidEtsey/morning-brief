import useWeather from '../hooks/useWeather'

const weatherBg = (description) => {
  if (description.includes('rain')) return 'bg-blue-50 border-blue-100'
  if (description.includes('cloud')) return 'bg-gray-50 border-gray-100'
  if (description.includes('clear')) return 'bg-amber-50 border-amber-100'
  return 'bg-white border-gray-100'
}

export default function WeatherWidget() {
  const { weather, loading, error } = useWeather()

  return (
    <div className={`rounded-2xl border p-5 flex flex-col gap-3  bg-white/10 transform transition-all duration-300 ease-in-out
            hover:-translate-y-2 hover:scale-105 hover:shadow-1.7xl 
     ${weather ? weatherBg(weather.description) : 'bg-white border-gray-100'}`}>
      <span className="text-xs font-medium uppercase tracking-widest text-gray-400">
        Weather
      </span>

      {loading && (
        <div className="animate-pulse space-y-2">
          <div className="h-8 bg-gray-100 rounded w-1/3" />
          <div className="h-3 bg-gray-100 rounded w-1/2" />
        </div>
      )}

      {error && <p className="text-sm text-red-400">{error}</p>}

      {weather && (
        <>
          <div className="flex items-end gap-3">
            <span className="text-5xl font-semibold text-gray-900">
              {weather.temp}°
            </span>
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt={weather.description}
              className="w-12 h-12"
            />
          </div>
          <p className="text-sm text-gray-600 capitalize">{weather.description}</p>
          <div className="flex gap-4 text-xs text-gray-400 pt-1 border-t border-gray-100">
            <span>Feels like {weather.feels}°</span>
            <span>Humidity {weather.humidity}%</span>
            <span>{weather.city}</span>
          </div>
        </>
      )}
    </div>
  )
}