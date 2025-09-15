/*
  App entry: sets up routes for Home, Wardrobe Input, Gallery, and Outfit Builder.
  Uses React Router v7 and Tailwind styles imported via index.css.
*/
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { WardrobeInputPage } from './pages/WardrobeInputPage.tsx'
import { WardrobeGalleryPage } from './pages/WardrobeGalleryPage.tsx'
import { OutfitGeneratorPage } from './pages/OutfitGeneratorPage.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'wardrobe/input', element: <WardrobeInputPage /> },
      { path: 'wardrobe/gallery', element: <WardrobeGalleryPage /> },
      { path: 'outfit/generator', element: <OutfitGeneratorPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
