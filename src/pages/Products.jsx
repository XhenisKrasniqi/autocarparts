
import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5002/products')

        if (!response.ok) {
          throw new Error('Nuk mund të ngarkohen produktet!')
        }

        const data = await response.json()
        setProducts(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  if (loading) {
    return <p className="py-12 text-center">Duke ngarkuar produktet...</p>
  }

  if (error) {
    return <p className="py-12 text-center text-red-500">{error}</p>
  }

  return (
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
  )
}

export default Products
