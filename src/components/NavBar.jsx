import { NavLink } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'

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
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 bg-primary px-6 py-4 text-white md:px-16">
      <h1 className="font-display text-2xl font-bold">AutoCarParts</h1>

      <div className="flex flex-wrap items-center gap-5">
        {links.map(({ to, name, Icon, button }) => (
          <NavLink
            key={to}
            to={to}
            aria-label={name}
            title={name}
            className={({ isActive }) => {
              if (button) return 'rounded-md bg-accent px-4 py-2 font-semibold text-primary'
              return isActive ? 'text-accent' : 'text-white'
            }}
          >
            {Icon ? <Icon size={22} /> : name}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}