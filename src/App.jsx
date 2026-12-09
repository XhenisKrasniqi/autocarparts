import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import LogIn from './pages/LogIn'
import Register from './pages/Register'
import Favorites from './pages/Favorites'
import Products from './pages/Products'
import Card from './pages/Card'
import NotFounded from './pages/NotFounded'


function App() {


  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<LogIn />} />
        <Route path='/register' element={<Register />} />
        <Route path='/products' element={<Products />} />
        <Route path='/favorites' element={<Favorites />} />
        <Route path='/card' element={<Card />} />
        <Route path='*' element={<NotFounded />} />
      </Routes>
    </div>
  )
}

export default App
