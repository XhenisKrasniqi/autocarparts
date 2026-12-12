
import { NavLink } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import logo from '../images/images.png'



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
    <nav className="bg-primary text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">

        
          <img src={logo} alt="AutoCarParts Logo" className="h-30 w-auto max-w-[220px] object-contain"/>
        

        <div className="flex flex-wrap items-center gap-5">
          {links.map(({ to, name, Icon, button }) => (
            <NavLink
              key={to}
              to={to}
              aria-label={name}
              title={name}
              className={({ isActive }) => {
                if (button)
                  return 'rounded-md bg-accent px-4 py-2 font-semibold text-primary'

                return isActive
                  ? 'text-accent'
                  : 'text-white transition hover:text-accent'
              }}
            >
              {Icon ? <Icon size={22} /> : name}
            </NavLink>
          ))}
        </div>

      </div>
    </nav>
  )
}
