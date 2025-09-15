/*
  Top navigation bar with links to each page. Highlights the active route.
  Includes a mobile menu toggle for small screens.
*/
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ThemeToggle } from './ThemeToggle'

export function NavBar() {
  const [open, setOpen] = useState(false)

  const linkClass = (isActive: boolean) =>
    `rounded px-3 py-2 text-sm transition-colors duration-200 ${
      isActive
        ? 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200'
        : 'text-gray-600 hover:text-gray-900'
    }`

  return (
    <header className="sticky top-0 z-10 border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/30 dark:border-gray-800 dark:bg-gray-900/60">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between gap-4">
          <Link to="/" className="font-semibold tracking-tight text-gray-900">
            DressMate
          </Link>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 ring-1 ring-gray-300 transition-colors hover:bg-gray-50 hover:text-gray-900"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                {open ? (
                  <path fillRule="evenodd" d="M6.225 4.811a1 1 0 0 1 1.414 0L12 9.172l4.361-4.36a1 1 0 1 1 1.414 1.414L13.414 10.586l4.36 4.361a1 1 0 1 1-1.414 1.414L12 12l-4.361 4.361a1 1 0 0 1-1.414-1.414l4.36-4.361-4.36-4.36a1 1 0 0 1 0-1.415Z" clipRule="evenodd" />
                ) : (
                  <path fillRule="evenodd" d="M3.75 6.75A.75.75 0 0 1 4.5 6h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Zm0 5.25a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Zm.75 4.5a.75.75 0 0 0 0 1.5h15a.75.75 0 0 0 0-1.5h-15Z" clipRule="evenodd" />
                )}
              </svg>
            </button>
          </div>
          <nav className="hidden items-center gap-2 md:flex">
            <NavLink to="/" end className={({ isActive }) => linkClass(isActive)}>
              Home
            </NavLink>
            <NavLink to="/wardrobe/input" className={({ isActive }) => linkClass(isActive)}>
              Add Clothes
            </NavLink>
            <NavLink to="/wardrobe/gallery" className={({ isActive }) => linkClass(isActive)}>
              Wardrobe
            </NavLink>
            <NavLink to="/outfit/generator" className={({ isActive }) => linkClass(isActive)}>
              Outfit Generator
            </NavLink>
            <ThemeToggle />
          </nav>
        </div>
        {open && (
          <div className="md:hidden">
            <nav className="grid gap-1 pb-3">
              <NavLink to="/" end className={({ isActive }) => linkClass(isActive)} onClick={() => setOpen(false)}>
                Home
              </NavLink>
              <NavLink to="/wardrobe/input" className={({ isActive }) => linkClass(isActive)} onClick={() => setOpen(false)}>
                Add Clothes
              </NavLink>
              <NavLink to="/wardrobe/gallery" className={({ isActive }) => linkClass(isActive)} onClick={() => setOpen(false)}>
                Wardrobe
              </NavLink>
              <NavLink to="/outfit/generator" className={({ isActive }) => linkClass(isActive)} onClick={() => setOpen(false)}>
                Outfit Generator
              </NavLink>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}


