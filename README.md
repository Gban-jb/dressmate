## DressMate — Smart Wardrobe (React + Tailwind + Vite)

Beginner-friendly web app to manage your wardrobe and build outfits. Data is stored locally using `localStorage` for now.

### Quick start

```bash
npm install
npm run dev
```

Open the dev server URL printed in your terminal.

### Tech

- React + TypeScript (Vite)
- Tailwind CSS v4
- React Router v7
- Local storage for persistence

### Project structure

- `src/components/NavBar.tsx`: Top navigation.
- `src/pages/HomePage.tsx`: Landing with CTA buttons.
- `src/pages/WardrobeInputPage.tsx`: Add items form.
- `src/pages/WardrobeGalleryPage.tsx`: View/search items.
- `src/pages/OutfitGeneratorPage.tsx`: Simple outfit suggester.
- `src/storage/wardrobeStorage.ts`: Wrapper around localStorage.

### Notes

- Tailwind v4 is enabled via `@import "tailwindcss"` in `src/index.css`.
- You can safely delete `src/App.css` if unused.

### Next steps

- Hook into a real weather API to influence recommendations.
- Add image upload per item.
- Replace storage with a backend (Supabase/Firebase/Express + DB).

### Weather auto-detection (optional)

To auto-fill weather via OpenWeather:

1. Create a free API key on `https://openweathermap.org/api`.
2. Create a `.env` file in the project root with:

```
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

3. Restart the dev server:

```bash
npm run dev
```

The Outfit Generator will request your location and set weather automatically. If blocked or missing a key, it falls back to manual selection.
