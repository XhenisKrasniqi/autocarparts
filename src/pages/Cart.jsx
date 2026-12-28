
import React from 'react'
import { ShoppingCart, Trash2, Plus, Minus } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

import { useCart } from '../context/CartContext'

import frontLip from '../images/frontlip g30.jpeg'
import timon from '../images/timon amg.jpeg'
import diffuser from '../images/diffuser g30.jpeg'
import aerokit from '../images/aerokit-g01.jpeg'
import diffuserw222 from '../images/diffuser-w222.jpeg'
import diffuserw214 from '../images/diffuser-w214.jpeg'
import bodykit_golf8 from '../images/bodykit golf 8.jpeg'
import diffuser_brabus_w222 from '../images/diffuser brabus w222.jpeg'
import fara_golf8 from '../images/fara golf 8.jpeg'
import grill_amg_w222 from '../images/grill amg w222.jpeg'
import grill_brabus_w213 from '../images/grill brabus w213.jpeg'
import grill_brabus_w167 from '../images/grill brabus w167.jpeg'
import shtopa_f10 from '../images/shtopa f10.jpeg'
import shtopa_golf8 from '../images/shtopa golf 8.jpeg'
import spoiler_tiguan from '../images/spoiler tiguan.jpeg'

const productImages = {
  1: frontLip,
  2: timon,
  3: diffuser,
  4: diffuserw214,
  5: bodykit_golf8,
  6: diffuser_brabus_w222,
  7: fara_golf8,
  8: grill_amg_w222,
  9: grill_brabus_w213,
  10: grill_brabus_w167,
  11: shtopa_f10,
  12: shtopa_golf8,
  13: spoiler_tiguan,
  14: aerokit,
    15: diffuserw222
}

function Cart() {
  const navigate = useNavigate()

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cartTotal
  } = useCart()

  const totalProducts = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const handleCheckout = () => {
    navigate('/checkout')
  }

  return (
    <section className='mx-auto min-h-[60vh] max-w-6xl px-4 py-12'>


      <div className='mb-8 flex items-center gap-3'>
        <ShoppingCart size={30} className='text-blue-600' />

        <h2 className='text-3xl font-bold text-slate-900'>
          Shporta Ime
        </h2>
      </div>

      {cart.length === 0 ? (

        /* Empty cart */
        <div className='py-20 text-center'>

          <ShoppingCart
            size={55}
            className='mx-auto mb-4 text-slate-300'
          />

          <h3 className='text-xl font-semibold text-slate-700'>
            Shporta juaj është e zbrazët!
          </h3>

          <p className='mt-2 text-slate-500'>
            Shtoni produktet që dëshironi të blini.
          </p>

          <Link
            to='/products'
            className='mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700'
          >
            Shiko produktet
          </Link>

        </div>

      ) : (

        <div className='grid grid-cols-1 gap-8 lg:grid-cols-3'>

   
          <div className='space-y-5 lg:col-span-2'>

            {cart.map((product) => (

              <div
                key={product.id}
                className='flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center'
              >

                <img
                  src={productImages[product.id]}
                  alt={product.title}
                  className='h-32 w-full rounded-lg object-cover sm:w-36'
                />

                <div className='flex-1'>

                  <h3 className='text-lg font-bold text-slate-900'>
                    {product.title}
                  </h3>

                  <p className='mt-1 text-sm text-slate-500'>
                    {product.carType}
                  </p>

                  <p className='mt-2 font-bold text-blue-600'>
                    {Number(product.price).toFixed(2)} €
                  </p>

           
                  <div className='mt-4 flex items-center gap-3'>

                    <button
                      type='button'
                      onClick={() => decreaseQuantity(product.id)}
                      className='rounded-md border p-2 transition hover:bg-slate-100'
                      aria-label='Zvogëlo sasinë'
                    >
                      <Minus size={16} />
                    </button>

                    <span className='font-semibold'>
                      {product.quantity}
                    </span>

                    <button
                      type='button'
                      onClick={() => increaseQuantity(product.id)}
                      className='rounded-md border p-2 transition hover:bg-slate-100'
                      aria-label='Rrit sasinë'
                    >
                      <Plus size={16} />
                    </button>

                  </div>

                </div>

         
                <div className='flex items-center justify-between gap-4 sm:flex-col sm:items-end'>

                  <p className='font-bold text-slate-900'>
                    {(Number(product.price) * product.quantity).toFixed(2)} €
                  </p>

                  <button
                    type='button'
                    onClick={() => removeFromCart(product.id)}
                    className='flex items-center gap-2 text-sm text-red-500 transition hover:text-red-700'
                  >
                    <Trash2 size={18} />
                    Largo
                  </button>

                </div>

              </div>

            ))}

          </div>

   
          <div className='h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-sm'>

            <h3 className='mb-5 text-xl font-bold text-slate-900'>
              Përmbledhja
            </h3>

            <div className='flex justify-between border-b border-slate-100 pb-4'>

              <span className='text-slate-500'>
                Produktet
              </span>

              <span className='font-semibold'>
                {totalProducts}
              </span>

            </div>

            <div className='mt-4 flex justify-between'>

              <span className='font-semibold text-slate-700'>
                Totali
              </span>

              <span className='text-xl font-bold text-blue-600'>
                {cartTotal.toFixed(2)} €
              </span>

            </div>

    
            <button
              type='button'
              onClick={handleCheckout}
              className='mt-6 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700'
            >
              Vazhdo te porosia
            </button>

            <Link
              to='/products'
              className='mt-4 block text-center text-sm font-medium text-slate-500 transition hover:text-blue-600'
            >
              Vazhdo blerjet
            </Link>

          </div>

        </div>

      )}

    </section>
  )
}

export default Cart
