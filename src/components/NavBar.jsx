
import { NavLink } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import logo from '../images/images.png'

import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'

const links = [
  { to: '/', name: 'Home' },
  { to: '/about', name: 'About us' },
  { to: '/products', name: 'Products' },
]

function Navbar() {
  const { user, logout } = useAuth()
  const { cartCount } = useCart()
  const { favorites } = useFavorites()

  return (
    <nav className='bg-primary text-white'>
      <div className='mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-2'>

        {/* Logo */}
        <NavLink to='/'>
          <img
            src={logo}
            alt='AutoCarParts Logo'
            className='h-16 w-auto max-w-[150px] object-contain'
          />
        </NavLink>

        {/* Navigation links */}
        <div className='flex flex-wrap items-center gap-5'>

          {links.map(({ to, name }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive
                  ? 'text-accent'
                  : 'text-white transition hover:text-accent'
              }
            >
              {name}
            </NavLink>
          ))}

          {/* Favorites */}
          <NavLink
            to='/favorites'
            aria-label='Favorites'
            title='Favorites'
            className={({ isActive }) =>
              `relative transition hover:text-accent ${
                isActive ? 'text-accent' : 'text-white'
              }`
            }
          >
            <Heart size={22} />

            {user && favorites.length > 0 && (
              <span className='absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white'>
                {favorites.length}
              </span>
            )}
          </NavLink>

          {/* Cart */}
          <NavLink
            to='/cart'
            aria-label='Cart'
            title='Cart'
            className={({ isActive }) =>
              `relative transition hover:text-accent ${
                isActive ? 'text-accent' : 'text-white'
              }`
            }
          >
            <ShoppingCart size={22} />

            {user && cartCount > 0 && (
              <span className='absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white'>
                {cartCount}
              </span>
            )}
          </NavLink>

          {/* Login / Register / Logout */}
          {user ? (
            <>
              <span className='font-semibold text-white'>
                Përshëndetje, {user.name}!
              </span>

              <button
                type='button'
                onClick={logout}
                className='rounded-md bg-accent px-4 py-2 font-semibold text-primary transition hover:opacity-90'
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to='/login'
                className={({ isActive }) =>
                  isActive
                    ? 'text-accent'
                    : 'text-white transition hover:text-accent'
                }
              >
                Login
              </NavLink>

              <NavLink
                to='/register'
                className='rounded-md bg-accent px-4 py-2 font-semibold text-primary transition hover:opacity-90'
              >
                Register
              </NavLink>
            </>
          )}

        </div>
      </div>
    </nav>
  )
}

export default Navbar
