import { NavLink } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import logo from '../images/images.png'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/', name: 'Home' },
  { to: '/about', name: 'About us' },
  { to: '/products', name: 'Products' },
  { to: '/favorites', name: 'Favorites', Icon: Heart },
  { to: '/cart', name: 'Cart', Icon: ShoppingCart },
  { to: '/login', name: 'Login' },
  { to: '/register', name: 'Register', button: true },
]

export default function Navbar() {
  const { user, logout } = useAuth()

  const visibleLinks = links.filter(({ to }) =>
    user ? to !== '/login' && to !== '/register' : true
  )

  return (
    <nav className="bg-primary text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-2">

        {/* Logo */}
        <NavLink to="/">
          <img
            src={logo}
            alt="AutoCarParts Logo"
            className="h-16 w-auto max-w-[150px] object-contain"
          />
        </NavLink>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center gap-5">
          {visibleLinks.map(({ to, name, Icon, button }) => (
            <NavLink
              key={to}
              to={to}
              aria-label={name}
              title={name}
              className={({ isActive }) => {
                if (button) {
                  return 'rounded-md bg-accent px-4 py-2 font-semibold text-primary'
                }

                return isActive
                  ? 'text-accent'
                  : 'text-white transition hover:text-accent'
              }}
            >
              {Icon ? <Icon size={22} /> : name}
            </NavLink>
          ))}

          {/* User Authentication */}
          {user && (
            <>
              <span className="font-semibold text-white">
                Përshëndetje, {user.name}!
              </span>

              <button
                onClick={logout}
                className="rounded-md bg-accent px-4 py-2 font-semibold text-primary"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}