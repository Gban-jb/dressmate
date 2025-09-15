/*
  Simple form to add wardrobe items into localStorage using wardrobeStorage.
*/
import type { FormEvent } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { wardrobeStorage } from '../storage/wardrobeStorage'

export function WardrobeInputPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [type, setType] = useState<'Shirt' | 'Pants' | 'Jacket' | 'Shoes' | 'Accessory'>('Shirt')
  const [color, setColor] = useState('')
  const [style, setStyle] = useState<'Casual' | 'Formal' | 'Party' | 'Sporty' | 'Everyday'>('Everyday')
  const [weather, setWeather] = useState<'Hot' | 'Cold' | 'Rainy' | 'Any'>('Any')
  const [imageUrl, setImageUrl] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)

  async function toDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(String(reader.result))
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const dataUrl = imageFile ? await toDataUrl(imageFile) : undefined
    const finalImage = imageUrl || dataUrl
    wardrobeStorage.addItem({ name, type, color, style, weather, imageUrl: finalImage })
    navigate('/wardrobe/gallery')
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-10">
      <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Add Wardrobe Item</h2>
      <p className="mt-2 text-gray-600">Quickly save items to your local wardrobe. You can change storage later.</p>
      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4">
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Item name</span>
          <input
            className="rounded-lg border border-gray-300 px-3 py-2 outline-none placeholder:text-gray-400 transition focus:ring-2 focus:ring-indigo-600"
            placeholder="e.g., White T-Shirt"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Type</span>
          <select
            className="rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:ring-2 focus:ring-indigo-600"
            value={type}
            onChange={(e) => setType(e.target.value as typeof type)}
          >
            <option>Shirt</option>
            <option>Pants</option>
            <option>Jacket</option>
            <option>Shoes</option>
            <option>Accessory</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Color</span>
          <input
            className="rounded-lg border border-gray-300 px-3 py-2 outline-none placeholder:text-gray-400 transition focus:ring-2 focus:ring-indigo-600"
            placeholder="e.g., Black"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </label>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            <span className="text-gray-700">Style / Event</span>
            <select
              className="rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:ring-2 focus:ring-indigo-600"
              value={style}
              onChange={(e) => setStyle(e.target.value as typeof style)}
            >
              <option>Casual</option>
              <option>Formal</option>
              <option>Party</option>
              <option>Sporty</option>
              <option>Everyday</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            <span className="text-gray-700">Weather suitability</span>
            <select
              className="rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:ring-2 focus:ring-indigo-600"
              value={weather}
              onChange={(e) => setWeather(e.target.value as typeof weather)}
            >
              <option>Any</option>
              <option>Hot</option>
              <option>Cold</option>
              <option>Rainy</option>
            </select>
          </label>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <label className="grid gap-1 text-sm">
            <span className="text-gray-700">Image URL (optional)</span>
            <input
              className="rounded-lg border border-gray-300 px-3 py-2 outline-none placeholder:text-gray-400 transition focus:ring-2 focus:ring-indigo-600"
              placeholder="https://..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </label>
          <div className="text-center text-xs text-gray-500">or</div>
          <label className="grid gap-1 text-sm">
            <span className="text-gray-700">Upload image (optional)</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
              className="rounded-lg border border-gray-300 px-3 py-2 transition file:mr-4 file:rounded-md file:border-0 file:bg-indigo-600 file:px-3 file:py-2 file:text-white hover:file:bg-indigo-500"
            />
          </label>
        </div>
        <button
          type="submit"
          className="mt-2 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white shadow transition hover:bg-indigo-500"
        >
          Save Item
        </button>
      </form>
    </section>
  )
}


