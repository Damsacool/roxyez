import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Books", path: "/books" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
]

function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:border-yellow-500 hover:text-yellow-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 transition-colors duration-200"
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      aria-pressed={dark}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        {dark ? (
          <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </>
        )}
      </svg>
    </button>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark")
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }, [dark])

  return (
    <nav className="bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link to="/" className="flex items-center">
          <img
            src="/roxlogo.svg"
            alt="RoxyEZ"
            className="h-12 w-auto"
            />
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-yellow-600 border-b-2 border-yellow-600 pb-1"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="https://roxyezacademy.com/shop/"
              className="text-sm font-bold tracking-wide transition-colors duration-200 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              Shop My Products
            </a>
          </li>
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle dark={dark} onToggle={() => setDark(!dark)} />
          <Link
            to="/contact"
            className="bg-gray-900 dark:bg-yellow-500 text-white dark:text-gray-950 text-sm px-5 py-2.5 rounded-full hover:bg-yellow-600 dark:hover:bg-yellow-400 transition-colors duration-200"
          >
            Work With Me
          </Link>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle dark={dark} onToggle={() => setDark(!dark)} />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1.5 p-2"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className={`block w-6 h-0.5 bg-gray-900 dark:bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-900 dark:bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-900 dark:bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium ${
                isActive(link.path) ? "text-yellow-600" : "text-gray-700 dark:text-gray-400"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://roxyezacademy.com/shop/"
            className="text-sm font-bold text-gray-700 dark:text-gray-400"
          >
            Shop My Products
          </a>
          <div className="flex items-center gap-4">
            
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="bg-gray-900 dark:bg-yellow-500 text-white dark:text-gray-950 text-sm px-5 py-2.5 rounded-full text-center hover:bg-yellow-600 transition-colors duration-200"
            >
              Work With Me
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}