
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import { ShoppingCart, User, Mail, Phone, MapPin } from 'lucide-react'

import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

function Checkout() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const {
    cart,
    cartTotal,
    removeFromCart
  } = useCart()

  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    phone: '',
    city: '',
    address: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [orderId, setOrderId] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (cart.length === 0) {
      navigate('/products')
      return
    }

    setLoading(true)
    setError('')

    const newOrderId = `ACP-${Date.now()}`

    const productsText = cart.map((product) =>
      `${product.title} - Sasia: ${product.quantity} - Çmimi: ${(Number(product.price) * product.quantity).toFixed(2)} €`
    ).join('\n')

    const order = {
      id: newOrderId,
      customer: formData,
      products: cart,
      total: cartTotal,
      date: new Date().toISOString(),
      status: 'Në pritje',
    }

    const templateParams = {
      to_email: formData.email,
      customer_name: `${formData.firstName} ${formData.lastName}`,
      order_id: newOrderId,
      products: productsText,
      total: cartTotal.toFixed(2),
      phone: formData.phone,
      city: formData.city,
      address: formData.address,
    }

    try {
      await emailjs.send(
        'service_57jtrrp',
        'template_fsanxpp',
        templateParams,
        'pqxAssRiV342EKZVL'
      )

      const previousOrders = JSON.parse(
        localStorage.getItem('orders') || '[]'
      )

      localStorage.setItem(
        'orders',
        JSON.stringify([...previousOrders, order])
      )

      cart.forEach((product) => removeFromCart(product.id))

      setOrderId(newOrderId)
      setSuccess(true)

    }  catch (err) {
  console.error('EmailJS ERROR:', err)
  console.log('Status:', err.status)
  console.log('Text:', err.text)

  setError(`Gabim ${err.status}: ${err.text}`)
} finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <section className='mx-auto max-w-2xl px-4 py-20 text-center'>
        <div className='rounded-2xl border border-green-200 bg-white p-10 shadow-sm'>
          <div className='mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600'>
            ✓
          </div>

          <h2 className='text-2xl font-bold text-slate-900'>
            Porosia u konfirmua!
          </h2>

          <p className='mt-3 text-slate-500'>
            Faleminderit që zgjodhët AutoCarParts.
            Emaili i konfirmimit u dërgua në:
          </p>

          <p className='mt-2 font-semibold text-blue-600'>
            {formData.email}
          </p>

          <p className='mt-4 text-sm text-slate-500'>
            Numri i porosisë: {orderId}
          </p>

          <button
            onClick={() => navigate('/products')}
            className='mt-7 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700'
          >
            Vazhdo blerjet
          </button>
        </div>
      </section>
    )
  }

  if (cart.length === 0) {
    return (
      <section className='mx-auto max-w-6xl px-4 py-20 text-center'>
        <ShoppingCart size={55} className='mx-auto mb-4 text-slate-300' />

        <h2 className='text-2xl font-bold text-slate-800'>
          Shporta juaj është e zbrazët!
        </h2>

        <Link
          to='/products'
          className='mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700'
        >
          Shiko produktet
        </Link>
      </section>
    )
  }

  return (
    <section className='mx-auto max-w-6xl px-4 py-12'>
      <div className='mb-8'>
        <h2 className='text-3xl font-bold text-slate-900'>
          Përfundo porosinë
        </h2>

        <p className='mt-2 text-slate-500'>
          Plotëso të dhënat për të vazhduar me porosinë.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-8 lg:grid-cols-3'>

        <form
          onSubmit={handleSubmit}
          className='space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2'
        >
          <h3 className='flex items-center gap-2 text-xl font-bold text-slate-900'>
            <User className='text-blue-600' />
            Të dhënat e klientit
          </h3>

          <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
            <div>
              <label className='mb-2 block text-sm font-medium text-slate-700'>
                Emri
              </label>
              <input
                type='text'
                name='firstName'
                value={formData.firstName}
                onChange={handleChange}
                required
                placeholder='Shkruaj emrin'
                className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500'
              />
            </div>

            <div>
              <label className='mb-2 block text-sm font-medium text-slate-700'>
                Mbiemri
              </label>
              <input
                type='text'
                name='lastName'
                value={formData.lastName}
                onChange={handleChange}
                required
                placeholder='Shkruaj mbiemrin'
                className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500'
              />
            </div>
          </div>

          <div>
            <label className='mb-2 flex items-center gap-2 text-sm font-medium text-slate-700'>
              <Mail size={17} />
              Email
            </label>
            <input
              type='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              required
              placeholder='example@email.com'
              className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500'
            />
          </div>

          <div>
            <label className='mb-2 flex items-center gap-2 text-sm font-medium text-slate-700'>
              <Phone size={17} />
              Numri i telefonit
            </label>
            <input
              type='tel'
              name='phone'
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder='+383 4X XXX XXX'
              className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500'
            />
          </div>

          <div>
            <label className='mb-2 flex items-center gap-2 text-sm font-medium text-slate-700'>
              <MapPin size={17} />
              Qyteti
            </label>
            <input
              type='text'
              name='city'
              value={formData.city}
              onChange={handleChange}
              required
              placeholder='Shkruaj qytetin'
              className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500'
            />
          </div>

          <div>
            <label className='mb-2 block text-sm font-medium text-slate-700'>
              Adresa e dërgesës
            </label>
            <textarea
              name='address'
              value={formData.address}
              onChange={handleChange}
              required
              rows='3'
              placeholder='Shkruaj adresën e plotë'
              className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500'
            />
          </div>

          {error && (
            <div className='rounded-lg bg-red-50 p-4 text-sm text-red-600'>
              {error}
            </div>
          )}

          <button
            type='submit'
            disabled={loading}
            className='w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60'
          >
            {loading ? 'Duke dërguar porosinë...' : 'Konfirmo porosinë'}
          </button>
        </form>

        <div className='h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-sm'>
          <h3 className='mb-5 flex items-center gap-2 text-xl font-bold text-slate-900'>
            <ShoppingCart className='text-blue-600' />
            Porosia juaj
          </h3>

          <div className='space-y-4'>
            {cart.map((product) => (
              <div
                key={product.id}
                className='flex justify-between gap-3 border-b border-slate-100 pb-4'
              >
                <div>
                  <p className='font-semibold text-slate-800'>
                    {product.title}
                  </p>
                  <p className='mt-1 text-sm text-slate-500'>
                    Sasia: {product.quantity}
                  </p>
                </div>

                <p className='whitespace-nowrap font-semibold text-slate-900'>
                  {(Number(product.price) * product.quantity).toFixed(2)} €
                </p>
              </div>
            ))}
          </div>

          <div className='mt-5 flex justify-between'>
            <span className='font-semibold text-slate-700'>
              Totali
            </span>

            <span className='text-xl font-bold text-blue-600'>
              {cartTotal.toFixed(2)} €
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Checkout
