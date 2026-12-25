
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ShoppingCart, Heart, ArrowLeft, Plus, Minus, Truck, ShieldCheck } from 'lucide-react'

import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'

import frontLip from '../images/frontlip g30.jpeg'
import timon from '../images/timon amg.jpeg'
import diffuser from '../images/diffuser g30.jpeg'
import aerokit from '../images/aerokit-g01.jpeg'

const productImages = {
  1: frontLip,
  2: timon,
  3: diffuser,
  5: aerokit,
}

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { user } = useAuth()
  const { addToCart } = useCart()
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites()

  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`http://localhost:5002/products/${id}`)

        if (!response.ok) {
          throw new Error('Produkti nuk u gjet!')
        }

        const data = await response.json()
        setProduct(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <div className='py-24 text-center text-lg text-slate-500'>
        Duke ngarkuar produktin...
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className='py-24 text-center'>
        <h2 className='text-2xl font-bold text-slate-800'>
          Produkti nuk u gjet!
        </h2>
        <button
          onClick={() => navigate('/products')}
          className='mt-5 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700'
        >
          Kthehu te produktet
        </button>
      </div>
    )
  }

  const favorite = isFavorite(product.id)

  const handleAddToCart = () => {
    if (!user) {
      navigate('/login')
      return
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
  }

  const handleFavorite = () => {
    if (!user) {
      navigate('/login')
      return
    }

    if (favorite) {
      removeFromFavorites(product.id)
    } else {
      addToFavorites(product)
    }
  }

  return (
    <section className='mx-auto min-h-screen max-w-6xl px-4 py-10'>

      <button
        onClick={() => navigate(-1)}
        className='mb-8 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600'
      >
        <ArrowLeft size={18} />
        Kthehu prapa
      </button>

      <div className='grid grid-cols-1 gap-12 md:grid-cols-2'>

    
        <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
          <div className='relative flex h-[350px] items-center justify-center bg-slate-50 p-6 md:h-[500px]'>

            <img
              src={productImages[String(product.id)]}
              alt={product.title}
              className='h-full w-full object-contain'
            />

            <span className='absolute left-5 top-5 rounded-md bg-blue-600 px-4 py-2 text-xs font-bold uppercase text-white'>
              {product.type}
            </span>

          </div>
        </div>

  
        <div className='flex flex-col justify-center'>

          <p className='mb-3 text-sm font-bold uppercase tracking-widest text-blue-600'>
            {product.carType}
          </p>

          <h1 className='text-3xl font-extrabold text-slate-900 md:text-4xl'>
            {product.title}
          </h1>

          <div className='my-6 border-b border-slate-200 pb-6'>
            <p className='text-3xl font-extrabold text-blue-600'>
              {Number(product.price).toFixed(2)} €
            </p>
          </div>

          <h3 className='mb-3 text-lg font-bold text-slate-900'>
            Përshkrimi i produktit
          </h3>

          <p className='leading-7 text-slate-500'>
            {product.description}
          </p>

          <div className='my-7 space-y-4 border-y border-slate-200 py-6'>

            <div className='flex items-center gap-3 text-slate-600'>
              <Truck className='text-blue-600' size={22} />
              <span className='text-sm'>Transport i sigurt</span>
            </div>

            <div className='flex items-center gap-3 text-slate-600'>
              <ShieldCheck className='text-blue-600' size={22} />
              <span className='text-sm'>Blerje e sigurt</span>
            </div>

          </div>

       
          <div className='mb-6'>
            <p className='mb-3 font-semibold text-slate-800'>
              Sasia
            </p>

            <div className='flex w-fit items-center overflow-hidden rounded-lg border border-slate-300'>

              <button
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className='p-3 transition hover:bg-slate-100'
              >
                <Minus size={18} />
              </button>

              <span className='min-w-12 text-center font-bold'>
                {quantity}
              </span>

              <button
                onClick={() => setQuantity(prev => prev + 1)}
                className='p-3 transition hover:bg-slate-100'
              >
                <Plus size={18} />
              </button>

            </div>
          </div>

   
          <div className='flex flex-col gap-3 sm:flex-row'>

            <button
              onClick={handleAddToCart}
              className='flex flex-1 items-center justify-center gap-3 rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700'
            >
              <ShoppingCart size={20} />
              Shto në shportë
            </button>

            <button
              onClick={handleFavorite}
              className={`flex items-center justify-center gap-2 rounded-lg border px-6 py-4 font-semibold transition ${
                favorite
                  ? 'border-red-200 bg-red-50 text-red-500'
                  : 'border-slate-300 text-slate-700 hover:border-red-400 hover:text-red-500'
              }`}
            >
              <Heart size={20} fill={favorite ? 'currentColor' : 'none'} />
              Favorites
            </button>

          </div>

          <div className='mt-6 rounded-lg bg-slate-50 p-4'>
            <p className='text-sm text-slate-500'>
              Marka: <span className='font-semibold text-slate-800'>{product.carType}</span>
            </p>
            <p className='mt-2 text-sm text-slate-500'>
              Kategoria: <span className='font-semibold text-slate-800'>{product.type}</span>
            </p>
            <p className='mt-2 text-sm text-slate-500'>
              ID Produktit: <span className='font-semibold text-slate-800'>{product.id}</span>
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ProductDetails
