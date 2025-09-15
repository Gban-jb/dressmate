/*
  Rule-based outfit generator: choose items by type based on event + weather.
  - Types: Shirt, Pants, Jacket, Shoes (Accesssory optional future)
  - Prefers items matching selected style and weather; falls back if needed
*/
import { useEffect, useMemo, useState } from 'react'
import { wardrobeStorage, type WardrobeItem } from '../storage/wardrobeStorage'
import { detectWeatherFromGeolocation } from '../services/weather'
import { outfitStorage } from '../storage/outfitStorage'
import { Link } from 'react-router-dom'

type Weather = 'Any' | 'Hot' | 'Cold' | 'Rainy'
type EventType = 'Casual' | 'Formal' | 'Party' | 'Sporty' | 'Everyday'

type ClothingType = 'Shirt' | 'Pants' | 'Jacket' | 'Shoes' | 'Accessory'

function normalizeType(item: WardrobeItem): ClothingType | undefined {
  if (item.type) return item.type
  // Fallback for older items: infer from category
  switch (item.category) {
    case 'Top':
      return 'Shirt'
    case 'Bottom':
      return 'Pants'
    case 'Outerwear':
      return 'Jacket'
    case 'Footwear':
      return 'Shoes'
    case 'Accessory':
      return 'Accessory'
    default:
      return undefined
  }
}

function requiredTypesFor(eventType: EventType, weather: Weather): ClothingType[] {
  const base: ClothingType[] = ['Shirt', 'Pants', 'Shoes']
  if (weather === 'Cold' || weather === 'Rainy') base.push('Jacket')
  // Simple adjustments per event type (can be expanded later)
  if (eventType === 'Formal') {
    // Prefer no outerwear unless cold/rainy; base already includes essentials
  }
  return base
}

export function OutfitGeneratorPage() {
  const [eventType, setEventType] = useState<EventType>('Casual')
  const [weather, setWeather] = useState<Weather>('Any')
  const [seed, setSeed] = useState(0)
  const items = wardrobeStorage.getAll()
  const [autoLoading, setAutoLoading] = useState(false)
  const [autoInfo, setAutoInfo] = useState<{ city?: string; tempC?: number; condition?: string } | null>(null)
  const [autoError, setAutoError] = useState<string | null>(null)

  async function refreshWeather() {
    try {
      setAutoError(null)
      setAutoLoading(true)
      const res = await detectWeatherFromGeolocation()
      if (res) {
        setWeather(res.category)
        setAutoInfo({ city: res.city, tempC: res.tempC, condition: res.condition })
      } else {
        setAutoError('Weather unavailable. Set API key or allow location.')
      }
    } finally {
      setAutoLoading(false)
    }
  }

  useEffect(() => {
    // Auto-detect on first load
    refreshWeather()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const pick = <T,>(arr: T[]): T | undefined => {
    if (arr.length === 0) return undefined
    const idx = Math.floor(Math.random() * arr.length)
    return arr[idx]
  }

  const recommendation = useMemo(() => {
    const needed = requiredTypesFor(eventType, weather)
    const chosen: WardrobeItem[] = []

    const stylePref = eventType
    const weatherPref = weather

    for (const need of needed) {
      const candidates = items.filter((it) => normalizeType(it) === need)
      // Prefer matches by style and weather, then fallbacks
      const strong = candidates.filter(
        (it) => (it.style === stylePref || (stylePref === 'Everyday' && it.style === 'Everyday')) &&
          (weatherPref === 'Any' || it.weather === weatherPref || it.weather === 'Any')
      )
      const medium = candidates.filter(
        (it) => it.style === stylePref || weatherPref === 'Any' || it.weather === weatherPref || it.weather === 'Any'
      )
      const pool = strong.length > 0 ? strong : medium.length > 0 ? medium : candidates
      const chosenItem = pick(pool)
      if (chosenItem) chosen.push(chosenItem)
    }

    return chosen
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, eventType, weather, seed])

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Outfit Generator</h2>
          <p className="mt-1 text-gray-600">Pick an event and weather, then shuffle for ideas.</p>
        </div>
        <button
          onClick={() => setSeed((s) => s + 1)}
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow transition hover:bg-indigo-500"
        >
          Shuffle
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Event Type</span>
          <select
            className="rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:ring-2 focus:ring-indigo-600"
            value={eventType}
            onChange={(e) => setEventType(e.target.value as EventType)}
          >
            <option>Casual</option>
            <option>Formal</option>
            <option>Party</option>
            <option>Sporty</option>
            <option>Everyday</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Weather</span>
          <select
            className="rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:ring-2 focus:ring-indigo-600"
            value={weather}
            onChange={(e) => setWeather(e.target.value as Weather)}
          >
            <option>Any</option>
            <option>Hot</option>
            <option>Cold</option>
            <option>Rainy</option>
          </select>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={refreshWeather}
              disabled={autoLoading}
              className="inline-flex items-center justify-center rounded-md bg-white px-2.5 py-1 text-xs ring-1 ring-indigo-200 transition hover:bg-indigo-50 disabled:opacity-60"
            >
              {autoLoading ? 'Detecting…' : 'Use current weather'}
            </button>
            {autoInfo && (
              <span className="text-xs text-gray-600">
                {autoInfo.city ? `${autoInfo.city} · ` : ''}
                {typeof autoInfo.tempC === 'number' ? `${Math.round(autoInfo.tempC)}°C · ` : ''}
                {autoInfo.condition ?? ''}
              </span>
            )}
            {autoError && <span className="text-xs text-red-600">{autoError}</span>}
          </div>
        </label>
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Suggested Outfit</h3>
          {recommendation.length > 0 && (
            <button
              onClick={() => outfitStorage.addOutfit(eventType, weather, recommendation.map((i) => i.id))}
              className="inline-flex items-center justify-center rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-gray-900 ring-1 ring-gray-300 hover:bg-gray-50"
            >
              Save this outfit
            </button>
          )}
        </div>
        {recommendation.length === 0 ? (
          <div className="rounded-xl border border-dashed p-8 text-center text-gray-500">
            Not enough matching items yet. Try adding more to your wardrobe.
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {recommendation.map((it) => (
              <li key={it.id} className="overflow-hidden rounded-xl border bg-white shadow-sm">
                {it.imageUrl && (
                  <div className="aspect-[4/3] w-full bg-gray-100">
                    <img src={it.imageUrl} alt={it.name} className="h-full w-full object-cover" />
                  </div>
                )}
                <div className="p-4">
                  <p className="font-medium text-gray-900">{it.name}</p>
                  <p className="text-sm text-gray-500">
                    {(it.type ?? it.category)}{it.color ? ` · ${it.color}` : ''}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {it.style && (
                      <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-200">
                        {it.style}
                      </span>
                    )}
                    {it.weather && (
                      <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
                        {it.weather}
                      </span>
                    )}
                    <Link
                      to={`/wardrobe/gallery?q=${encodeURIComponent(it.name)}`}
                      className="ml-auto text-xs text-gray-600 underline decoration-dotted underline-offset-4 hover:text-gray-900"
                    >
                      Open in Gallery
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}


