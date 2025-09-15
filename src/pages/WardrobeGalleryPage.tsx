/*
  Displays saved wardrobe items with a search box and remove action.
*/
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { wardrobeStorage } from '../storage/wardrobeStorage'

export function WardrobeGalleryPage() {
  const [searchParams] = useSearchParams()
  const initialQ = searchParams.get('q') ?? ''
  const [query, setQuery] = useState(initialQ)
  const [typeFilter, setTypeFilter] = useState<'All' | 'Shirt' | 'Pants' | 'Jacket' | 'Shoes' | 'Accessory'>('All')
  const [styleFilter, setStyleFilter] = useState<'All' | 'Casual' | 'Formal' | 'Party' | 'Sporty' | 'Everyday'>('All')
  const [weatherFilter, setWeatherFilter] = useState<'All' | 'Hot' | 'Cold' | 'Rainy' | 'Any'>('All')
  const items = wardrobeStorage.getAll()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((it) => {
      const matchesQuery =
        q.length === 0 || [it.name, it.type, it.style, it.weather, it.color, it.category]
          .map((v) => (v ? String(v).toLowerCase() : ''))
          .some((v) => v.includes(q))
      const matchesType = typeFilter === 'All' || it.type === typeFilter
      const matchesStyle = styleFilter === 'All' || it.style === styleFilter
      const matchesWeather = weatherFilter === 'All' || it.weather === weatherFilter
      return matchesQuery && matchesType && matchesStyle && matchesWeather
    })
  }, [items, query, typeFilter, styleFilter, weatherFilter])

  function removeItem(id: string) {
    wardrobeStorage.removeItem(id)
    // trigger re-render by changing query slightly
    setQuery((q) => q + '')
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Wardrobe Gallery</h2>
          <p className="mt-1 text-gray-600">Your saved items are stored locally in this browser.</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search items"
            className="w-56 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none placeholder:text-gray-400 transition focus:ring-2 focus:ring-indigo-600"
          />
          <Link
            to="/outfit/generator"
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow transition hover:bg-indigo-500"
          >
            Outfit Generator
          </Link>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Type</span>
          <select
            className="rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:ring-2 focus:ring-indigo-600"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
          >
            <option>All</option>
            <option>Shirt</option>
            <option>Pants</option>
            <option>Jacket</option>
            <option>Shoes</option>
            <option>Accessory</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Style</span>
          <select
            className="rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:ring-2 focus:ring-indigo-600"
            value={styleFilter}
            onChange={(e) => setStyleFilter(e.target.value as typeof styleFilter)}
          >
            <option>All</option>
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
            value={weatherFilter}
            onChange={(e) => setWeatherFilter(e.target.value as typeof weatherFilter)}
          >
            <option>All</option>
            <option>Hot</option>
            <option>Cold</option>
            <option>Rainy</option>
            <option>Any</option>
          </select>
        </label>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item) => (
          <li key={item.id} className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            {item.imageUrl && (
              <div className="aspect-[4/3] w-full bg-gray-100">
                <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
              </div>
            )}
            <div className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    {item.type ?? item.category}
                    {item.color ? ` · ${item.color}` : ''}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {item.style && (
                      <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-200">
                        {item.style}
                      </span>
                    )}
                    {item.weather && (
                      <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
                        {item.weather}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="rounded-md px-2 py-1 text-xs text-red-600 ring-1 ring-red-200 hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="col-span-full rounded-xl border border-dashed p-8 text-center text-gray-500">
            No items yet. Add some from the Add Items page.
          </li>
        )}
      </ul>
    </section>
  )
}


