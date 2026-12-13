
import React from 'react'
import { ShoppingCart, Heart } from 'lucide-react'

function ProductCard({ product }) {
  return (
    <div className='group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl'>

      {/* Product Image */}
      <div className='relative h-56 overflow-hidden bg-slate-100'>

        <img
          src={product.image}
          alt={product.title}
          className='h-full w-full object-cover transition duration-500 group-hover:scale-110'
        />

        <button
          type='button'
          className='absolute right-3 top-3 rounded-full bg-white p-2 text-slate-600 shadow-md transition hover:text-red-500'
          aria-label='Shto te të preferuarat'
        >
          <Heart size={20} />
        </button>

        <span className='absolute left-3 top-3 rounded-md bg-blue-600 px-3 py-1 text-xs font-semibold uppercase text-white'>
          {product.type}
        </span>

      </div>

      {/* Product Details */}
      <div className='p-5'>

        <p className='text-xs font-semibold uppercase tracking-wide text-blue-600'>
          {product.carType}
        </p>

        <h3 className='mt-2 text-lg font-bold text-slate-900 transition group-hover:text-blue-600'>
          {product.title}
        </h3>

        <p className='mt-2 text-sm text-slate-500'>
          {product.description}
        </p>

        {/* Price and Cart */}
        <div className='mt-5 flex items-center justify-between border-t border-slate-100 pt-4'>

          <div>
            <p className='text-xs text-slate-400'>Çmimi</p>
            <span className='text-xl font-bold text-slate-900'>
              {product.price.toFixed(2)} €
            </span>
          </div>

          <button
            type='button'
            className='flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700'
          >
            <ShoppingCart size={18} />
            Shto në shportë
          </button>

        </div>

      </div>
    </div>
  )
}

export default ProductCard
