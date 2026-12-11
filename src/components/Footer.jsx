
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className='bg-slate-900 text-white'>

      <div className='mx-auto max-w-6xl px-4 py-12'>


        <div className='grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4'>

  
          <div>
            <h2 className='text-2xl font-bold'>
              Autocar<span className='text-blue-500'>parts</span>
            </h2>

            <p className='mt-4 text-sm leading-6 text-slate-400'>
              Discover the best products at affordable prices.
              Quality products, great deals and a better shopping experience.
            </p>

            <div className='mt-5 flex gap-4 text-sm text-slate-400'>
              <a href='#' className='hover:text-white'>Facebook</a>
              <a href='#' className='hover:text-white'>Instagram</a>
              <a href='#' className='hover:text-white'>Twitter</a>
            </div>
          </div>


          <div>
            <h3 className='mb-5 font-semibold'>Quick Links</h3>

            <ul className='space-y-3 text-sm text-slate-400'>
              <li><Link to='/' className='hover:text-white'>Home</Link></li>
              <li><Link to='/products' className='hover:text-white'>Products</Link></li>
              <li><Link to='/cart' className='hover:text-white'>Shopping Cart</Link></li>
              <li><Link to='/login' className='hover:text-white'>My Account</Link></li>
              <li><Link to='/register' className='hover:text-white'>Create Account</Link></li>
            </ul>
          </div>


          <div>
            <h3 className='mb-5 font-semibold'>Customer Service</h3>

            <ul className='space-y-3 text-sm text-slate-400'>
              <li><a href='#' className='hover:text-white'>Contact Us</a></li>
              <li><a href='#' className='hover:text-white'>Shipping Information</a></li>
              <li><a href='#' className='hover:text-white'>Returns & Refunds</a></li>
              <li><a href='#' className='hover:text-white'>Privacy Policy</a></li>
              <li><a href='#' className='hover:text-white'>Terms & Conditions</a></li>
            </ul>
          </div>

 
          <div>
            <h3 className='mb-5 font-semibold'>Newsletter</h3>

            <p className='mb-4 text-sm leading-6 text-slate-400'>
              Subscribe to receive updates about new products and special offers.
            </p>

            <form className='flex flex-col gap-3'>
              <input
                type='email'
                placeholder='Enter your email'
                className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500'
              />

              <button
                type='submit'
                className='rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700'
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>


        <div className='my-10 border-t border-slate-800'></div>


        <div className='flex flex-col items-center justify-between gap-4 text-center sm:flex-row'>

          <p className='text-sm text-slate-500'>
            © {new Date().getFullYear()} Autocarparts. All rights reserved.
          </p>

          <div className='flex gap-5 text-sm text-slate-400'>
            <span>Secure Shopping</span>
            <span>Fast Delivery</span>
            <span>Easy Returns</span>
          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer
