import { NavBar } from './components/NavBar'
import { Outlet } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-dvh flex flex-col">
      <NavBar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t bg-white/60 backdrop-blur py-4 text-center text-sm text-gray-500 dark:border-gray-800 dark:bg-gray-900/60">
        © {new Date().getFullYear()} DressMate
      </footer>
    </div>
  )
}

export default App
