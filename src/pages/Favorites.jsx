
import React from 'react'
import { Heart } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useFavorites } from '../context/FavoritesContext'

function Favorites() {
  const { favorites } = useFavorites()

  return (
    <section className='mx-auto min-h-[60vh] max-w-6xl px-4 py-12'>

      <div className='mb-8 flex items-center gap-3'>
        <Heart className='text-red-500' size={30} />

        <h2 className='text-3xl font-bold text-slate-900'>
          Produktet e Preferuara
        </h2>
      </div>

      {favorites.length === 0 ? (
        <div className='py-20 text-center'>
          <Heart size={55} className='mx-auto mb-4 text-slate-300' />

          <h3 className='text-xl font-semibold text-slate-700'>
            Nuk keni produkte të preferuara!
          </h3>

          <p className='mt-2 text-slate-500'>
            Shtoni produktet që ju pëlqejnë duke klikuar ikonën ❤️.
          </p>
        </div>
      ) : (
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </section>
  )
}

export default Favorites
