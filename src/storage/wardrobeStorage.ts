/*
  Lightweight localStorage wrapper for wardrobe items.
  - All items are stored under a single STORAGE_KEY.
  - Provides getAll, addItem, removeItem, and clearAll helpers.
*/
export type WardrobeItem = {
  id: string
  name: string
  // High-level category used by the outfit generator (derived from type)
  category: 'Top' | 'Bottom' | 'Outerwear' | 'Footwear' | 'Accessory'
  // Specific type as requested in the form
  type?: 'Shirt' | 'Pants' | 'Jacket' | 'Shoes' | 'Accessory'
  color?: string
  style?: 'Casual' | 'Formal' | 'Party' | 'Sporty' | 'Everyday'
  weather?: 'Hot' | 'Cold' | 'Rainy' | 'Any'
  imageUrl?: string // can be a URL or a data URL from an uploaded file
}

type NewItem = Omit<WardrobeItem, 'id' | 'category'> & { category?: WardrobeItem['category'] }

const STORAGE_KEY = 'dressmate:wardrobe:v1'

function load(): WardrobeItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed as WardrobeItem[]
    return []
  } catch {
    return []
  }
}

function save(items: WardrobeItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

function generateId() {
  return `itm_${Math.random().toString(36).slice(2, 10)}`
}

function inferCategoryFromType(type: WardrobeItem['type'] | undefined): WardrobeItem['category'] | undefined {
  if (!type) return undefined
  switch (type) {
    case 'Shirt':
      return 'Top'
    case 'Pants':
      return 'Bottom'
    case 'Jacket':
      return 'Outerwear'
    case 'Shoes':
      return 'Footwear'
    case 'Accessory':
      return 'Accessory'
  }
}

export const wardrobeStorage = {
  getAll(): WardrobeItem[] {
    return load()
  },
  addItem(item: NewItem): WardrobeItem {
    const items = load()
    const derivedCategory = item.category ?? inferCategoryFromType(item.type)
    const newItem: WardrobeItem = { id: generateId(), ...item, category: (derivedCategory ?? 'Accessory') }
    items.push(newItem)
    save(items)
    return newItem
  },
  removeItem(id: string): void {
    const items = load().filter((it) => it.id !== id)
    save(items)
  },
  clearAll(): void {
    save([])
  },
}


