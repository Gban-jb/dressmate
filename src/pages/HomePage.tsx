/*
  Landing page with quick links to the main app areas.
*/
import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-50 via-white to-sky-50 ring-1 ring-gray-200">
        <div className="grid items-center gap-8 p-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">Dress smarter, feel better</h1>
            <p className="mt-3 max-w-xl text-gray-600">
              DressMate suggests outfits based on the weather, your event, and your personal style. Organize your
              wardrobe and build looks you love.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/wardrobe/input"
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-white shadow transition hover:bg-indigo-500"
              >
                Add Clothes
              </Link>
              <Link
                to="/wardrobe/gallery"
                className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-gray-900 ring-1 ring-gray-300 transition hover:bg-gray-50"
              >
                Wardrobe
              </Link>
              <Link
                to="/outfit/generator"
                className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-gray-900 ring-1 ring-gray-300 transition hover:bg-gray-50"
              >
                Outfit Generator
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-200/40 via-transparent to-transparent" />
            <div className="mx-auto grid max-w-md grid-cols-3 gap-3">
              <div className="h-28 rounded-xl bg-white shadow-sm ring-1 ring-gray-200" />
              <div className="h-28 rounded-xl bg-white shadow-sm ring-1 ring-gray-200" />
              <div className="h-28 rounded-xl bg-white shadow-sm ring-1 ring-gray-200" />
              <div className="h-28 rounded-xl bg-white shadow-sm ring-1 ring-gray-200" />
              <div className="h-28 rounded-xl bg-white shadow-sm ring-1 ring-gray-200" />
              <div className="h-28 rounded-xl bg-white shadow-sm ring-1 ring-gray-200" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


