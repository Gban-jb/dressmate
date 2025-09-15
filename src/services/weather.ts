export type WeatherCategory = 'Hot' | 'Cold' | 'Rainy' | 'Any'

type OpenWeatherResponse = {
  name?: string
  weather?: { main?: string; description?: string }[]
  main?: { temp?: number }
}

function getPosition(options?: PositionOptions): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error('Geolocation not supported'))
      return
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, options)
  })
}

function mapToCategory(tempC: number | undefined, weatherMain: string | undefined): WeatherCategory {
  const main = (weatherMain || '').toLowerCase()
  if (main.includes('rain') || main.includes('drizzle') || main.includes('thunder')) return 'Rainy'
  if (typeof tempC === 'number') {
    if (tempC >= 24) return 'Hot'
    if (tempC <= 12) return 'Cold'
  }
  return 'Any'
}

export async function detectWeatherFromGeolocation(): Promise<{
  category: WeatherCategory
  city?: string
  tempC?: number
  condition?: string
} | null> {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY as string | undefined
  if (!apiKey) return null

  try {
    const pos = await getPosition({ enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 })
    const lat = pos.coords.latitude
    const lon = pos.coords.longitude
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
    const res = await fetch(url)
    if (!res.ok) throw new Error('Weather fetch failed')
    const data = (await res.json()) as OpenWeatherResponse
    const tempC = data.main?.temp
    const condition = data.weather?.[0]?.main
    const city = data.name
    const category = mapToCategory(tempC, condition)
    return { category, city, tempC, condition }
  } catch (err) {
    return null
  }
}


