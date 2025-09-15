export type SavedOutfit = {
  id: string
  createdAt: string
  eventType: string
  weather: string
  itemIds: string[]
}

const STORAGE_KEY = 'dressmate:outfits:v1'

function load(): SavedOutfit[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed as SavedOutfit[] : []
  } catch {
    return []
  }
}

function save(outfits: SavedOutfit[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(outfits))
}

function generateId() {
  return `out_${Math.random().toString(36).slice(2, 10)}`
}

export const outfitStorage = {
  getAll(): SavedOutfit[] {
    return load()
  },
  addOutfit(eventType: string, weather: string, itemIds: string[]): SavedOutfit {
    const list = load()
    const outfit: SavedOutfit = {
      id: generateId(),
      createdAt: new Date().toISOString(),
      eventType,
      weather,
      itemIds,
    }
    list.push(outfit)
    save(list)
    return outfit
  },
  clearAll(): void {
    save([])
  },
}


