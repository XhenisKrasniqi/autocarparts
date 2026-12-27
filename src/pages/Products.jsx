
import React, { useEffect, useState } from 'react'
import { Search, SlidersHorizontal, X, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from '../components/ProductCard'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')

  const [currentPage, setCurrentPage] = useState(1)
  const productsPerPage = 9

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5002/products')

        if (!response.ok) {
          throw new Error('Nuk mund të ngarkohen produktet!')
        }

        const data = await response.json()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  useEffect(() => {
    setCurrentPage(1)
  }, [search, selectedBrand, selectedCategory, sortBy])

  const filteredProducts = products
    .filter((product) => {
      const searchMatch =
        product.title.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase()) ||
        product.carType.toLowerCase().includes(search.toLowerCase())

      const brandMatch =
        selectedBrand === 'all' || product.carType === selectedBrand

      const categoryMatch =
        selectedCategory === 'all' || product.type === selectedCategory

      return searchMatch && brandMatch && categoryMatch
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') {
        return Number(a.price) - Number(b.price)
      }

      if (sortBy === 'price-high') {
        return Number(b.price) - Number(a.price)
      }

      if (sortBy === 'name') {
        return a.title.localeCompare(b.title)
      }

      return 0
    })

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

  const startIndex = (currentPage - 1) * productsPerPage
  const endIndex = startIndex + productsPerPage

  const currentProducts = filteredProducts.slice(startIndex, endIndex)

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const resetFilters = () => {
    setSearch('')
    setSelectedBrand('all')
    setSelectedCategory('all')
    setSortBy('default')
    setCurrentPage(1)
  }

  if (loading) {
    return (
      <div className='py-24 text-center text-lg text-slate-500'>
        Duke ngarkuar produktet...
      </div>
    )
  }

  if (error) {
    return (
      <div className='py-24 text-center text-red-500'>
        {error}
      </div>
    )
  }

  return (
    <section className='mx-auto min-h-screen max-w-7xl px-4 py-12'>

      <div className='mb-10 text-center'>
        <p className='mb-2 text-sm font-bold uppercase tracking-widest text-blue-600'>
          AutoCarParts
        </p>

        <h1 className='text-3xl font-extrabold text-slate-900 md:text-4xl'>
          Produktet Tona
        </h1>

        <p className='mt-3 text-slate-500'>
          Gjeni autopjesët dhe aksesorët e duhur për veturën tuaj.
        </p>
      </div>

      <div className='grid grid-cols-1 items-start gap-8 lg:grid-cols-4'>

        <aside className='rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-1'>

          <div className='mb-6 flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <SlidersHorizontal size={21} className='text-blue-600' />
              <h2 className='text-lg font-bold text-slate-900'>
                Filtrat
              </h2>
            </div>

            <button
              onClick={resetFilters}
              className='flex items-center gap-1 text-sm font-medium text-blue-600 transition hover:text-blue-800'
            >
              <RotateCcw size={15} />
              Pastro
            </button>
          </div>

          <div className='mb-7'>
            <label className='mb-2 block text-sm font-semibold text-slate-700'>
              Kërko produktin
            </label>

            <div className='relative'>
              <Search
                size={18}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
              />

              <input
                type='text'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder='Emri i produktit...'
                className='w-full rounded-lg border border-slate-300 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
              />
            </div>
          </div>

          <div className='mb-7'>
            <label className='mb-3 block text-sm font-semibold text-slate-700'>
              Marka e veturës
            </label>

            <div className='space-y-3'>
              {['all', 'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen'].map((brand) => (
                <label
                  key={brand}
                  className='flex cursor-pointer items-center gap-3 text-sm text-slate-600 transition hover:text-blue-600'
                >
                  <input
                    type='radio'
                    name='brand'
                    value={brand}
                    checked={selectedBrand === brand}
                    onChange={() => setSelectedBrand(brand)}
                    className='h-4 w-4 accent-blue-600'
                  />

                  {brand === 'all' ? 'Të gjitha markat' : brand}
                </label>
              ))}
            </div>
          </div>

          <div className='mb-7 border-t border-slate-100' />

          <div className='mb-7'>
            <label className='mb-3 block text-sm font-semibold text-slate-700'>
              Kategoria
            </label>

            <div className='space-y-3'>
              {[
                { value: 'all', label: 'Të gjitha kategoritë' },
                { value: 'exterior', label: 'Exterior' },
                { value: 'interior', label: 'Interior' },
              ].map((category) => (
                <label
                  key={category.value}
                  className='flex cursor-pointer items-center gap-3 text-sm text-slate-600 transition hover:text-blue-600'
                >
                  <input
                    type='radio'
                    name='category'
                    value={category.value}
                    checked={selectedCategory === category.value}
                    onChange={() => setSelectedCategory(category.value)}
                    className='h-4 w-4 accent-blue-600'
                  />

                  {category.label}
                </label>
              ))}
            </div>
          </div>

          <button
            onClick={resetFilters}
            className='flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50'
          >
            <X size={16} />
            Pastro të gjithë filtrat
          </button>

        </aside>

        <div className='lg:col-span-3'>

          <div className='mb-6 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center'>

            <div>
              <p className='font-semibold text-slate-800'>
                Produktet
              </p>

              <p className='mt-1 text-sm text-slate-500'>
                U gjetën {filteredProducts.length} produkte
              </p>
            </div>

            <div className='flex items-center gap-3'>
              <label htmlFor='sort' className='whitespace-nowrap text-sm text-slate-500'>
                Rendit sipas:
              </label>

              <select
                id='sort'
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className='w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 sm:w-auto'
              >
                <option value='default'>Default</option>
                <option value='price-low'>Çmimi: më i ulëti</option>
                <option value='price-high'>Çmimi: më i larti</option>
                <option value='name'>Emri A-Z</option>
              </select>
            </div>

          </div>

          {currentProducts.length > 0 ? (
            <>
              <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3'>
                {currentProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <div className='mt-12 flex flex-wrap items-center justify-center gap-2'>

                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className='flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40'
                  >
                    <ChevronLeft size={18} />
                    Previous
                  </button>

                  {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      className={`h-10 min-w-10 rounded-lg px-3 text-sm font-bold transition ${
                        currentPage === page
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'border border-slate-300 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className='flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40'
                  >
                    Next
                    <ChevronRight size={18} />
                  </button>

                </div>
              )}

              <p className='mt-4 text-center text-sm text-slate-500'>
                Duke shfaqur {startIndex + 1}–{Math.min(endIndex, filteredProducts.length)} nga {filteredProducts.length} produkte
              </p>
            </>
          ) : (
            <div className='rounded-xl border border-slate-200 bg-white px-5 py-20 text-center shadow-sm'>
              <Search
                size={45}
                className='mx-auto mb-4 text-slate-300'
              />

              <h3 className='text-xl font-bold text-slate-800'>
                Nuk u gjet asnjë produkt!
              </h3>

              <p className='mt-2 text-sm text-slate-500'>
                Provoni të ndryshoni kërkimin ose filtrat.
              </p>

              <button
                onClick={resetFilters}
                className='mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700'
              >
                Shfaq të gjitha produktet
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  )
}

export default Products
