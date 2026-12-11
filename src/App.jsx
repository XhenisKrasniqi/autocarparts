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
import Navbar from './components/NavBar'
import Footer from './components/Footer'
function App() {
  return (
    <div >
      <Navbar />
      <main className="px-6 py-6 md:px-16">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<AboutUs />} />
          <Route path='/login' element={<LogIn />} />
          <Route path='/register' element={<Register />} />
          <Route path='/products' element={<Products />} />
          <Route path='/favorites' element={<Favorites />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='*' element={<NotFounded />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App