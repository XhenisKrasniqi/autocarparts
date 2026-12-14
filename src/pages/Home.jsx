import React from 'react'
import HeroBanner from '../components/HeroBanner'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import AboutUsCard from '../components/AboutUsCard'

function Home() {
  return (
    <div>
      <HeroBanner />
          <section className='mx-auto max-w-6xl px-4 py-12'>

      <h2 className='mb-2 text-3xl font-bold text-slate-900'>
        Produktet Tona
      </h2>

      <p className='mb-8 text-slate-500'>
        Zbuloni autopjesët dhe aksesorët tanë.
      </p>

      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </section>
    <AboutUsCard />
    </div>
  )
}

export default Home