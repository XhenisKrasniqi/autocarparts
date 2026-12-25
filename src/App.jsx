
import './App.css'
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import LogIn from './pages/LogIn'
import Register from './pages/Register'
import Favorites from './pages/Favorites'
import Products from './pages/Products'
import AboutUs from './pages/AboutUs'
import NotFounded from './pages/NotFounded'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import ProductDetails from './pages/ProductDetails'

import Navbar from './components/NavBar'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Navbar />

      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<AboutUs />} />
          <Route path='/login' element={<LogIn />} />
          <Route path='/register' element={<Register />} />
          <Route path='/products' element={<Products />} />
          <Route path='/favorites' element={<Favorites />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='/products/:id' element={<ProductDetails />} />
          <Route path='*' element={<NotFounded />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
