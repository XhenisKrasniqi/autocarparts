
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
              Zbuloni produktet më të mira me çmime të përballueshme.
              Cilësi e lartë, oferta fantastike dhe një përvojë
              më e mirë e blerjes.
            </p>

            <div className='mt-5 flex gap-4 text-sm text-slate-400'>
              <a href='#' className='transition hover:text-white'>Facebook</a>
              <a href='#' className='transition hover:text-white'>Instagram</a>
              <a href='#' className='transition hover:text-white'>Twitter</a>
            </div>
          </div>


          <div>
            <h3 className='mb-5 font-semibold'>Lidhjet e Shpejta</h3>

            <ul className='space-y-3 text-sm text-slate-400'>
              <li><Link to='/' className='hover:text-white'>Ballina</Link></li>
              <li><Link to='/about' className='hover:text-white'>Rreth Nesh</Link></li>
              <li><Link to='/products' className='hover:text-white'>Produktet</Link></li>
              <li><Link to='/cart' className='hover:text-white'>Shporta</Link></li>
              <li><Link to='/login' className='hover:text-white'>Llogaria Ime</Link></li>
              <li><Link to='/register' className='hover:text-white'>Krijo Llogari</Link></li>
            </ul>
          </div>

          <div>
            <h3 className='mb-5 font-semibold'>Shërbimi për Klientë</h3>

            <ul className='space-y-3 text-sm text-slate-400'>
              <li><a href='#' className='hover:text-white'>Na Kontaktoni</a></li>
              <li><a href='#' className='hover:text-white'>Informacionet e Transportit</a></li>
              <li><a href='#' className='hover:text-white'>Kthimet dhe Rimbursimet</a></li>
              <li><a href='#' className='hover:text-white'>Politika e Privatësisë</a></li>
              <li><a href='#' className='hover:text-white'>Kushtet dhe Rregullat</a></li>
            </ul>
          </div>


          <div>
            <h3 className='mb-5 font-semibold'>Buletini Informativ</h3>

            <p className='mb-4 text-sm leading-6 text-slate-400'>
              Abonohu për të marrë informacione rreth produkteve
              të reja dhe ofertave speciale.
            </p>

            <form className='flex flex-col gap-3'>
              <input
                type='email'
                placeholder='Shkruani email-in tuaj'
                className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500'
              />

              <button
                type='submit'
                className='rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700'
              >
                Abonohu
              </button>
            </form>
          </div>

        </div>

        <div className='my-10 border-t border-slate-800'></div>


        <div className='flex flex-col items-center justify-between gap-4 text-center sm:flex-row'>

          <p className='text-sm text-slate-500'>
            © {new Date().getFullYear()} Autocarparts. Të gjitha të drejtat e rezervuara.
          </p>

          <div className='flex flex-wrap justify-center gap-5 text-sm text-slate-400'>
            <span>Blerje të Sigurta</span>
            <span>Transport i Shpejtë</span>
            <span>Kthim i Lehtë</span>
          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer
