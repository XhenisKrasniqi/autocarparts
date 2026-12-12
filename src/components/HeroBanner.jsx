
import React from 'react'
import { Link } from 'react-router-dom'

function HeroBanner() {
  return (
    <section className='relative overflow-hidden bg-slate-900 text-white'>

      <div className='absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-blue-950/70'></div>

      <div className='relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2 lg:py-28'>

     
        <div>
          <span className='inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-400'>
            Dyqani Juaj i Besuar për Autopjesë
          </span>

          <h1 className='mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl'>
            Gjithçka që i Duhet Makinës Suaj
            <span className='block text-blue-500'>
              në Një Vend!
            </span>
          </h1>

          <p className='mt-6 max-w-lg text-base leading-7 text-slate-400 sm:text-lg'>
            Zbuloni autopjesë dhe aksesorë të cilësisë së lartë
            me çmime të përballueshme. Gjeni gjithçka që ju
            nevojitet për ta mbajtur makinën tuaj në gjendjen më të mirë.
          </p>

          <div className='mt-8 flex flex-wrap gap-4'>
            <Link
              to='/products'
              className='rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700'
            >
              Bli Tani →
            </Link>

            <Link
              to='/products'
              className='rounded-lg border border-slate-600 px-7 py-3.5 font-semibold text-white transition hover:border-blue-500 hover:text-blue-400'
            >
              Shiko Produktet
            </Link>
          </div>

  
          <div className='mt-12 flex flex-wrap gap-8 border-t border-slate-700 pt-7'>

            <div>
              <h3 className='text-xl font-bold text-blue-500'>
                100%
              </h3>
              <p className='mt-1 text-sm text-slate-400'>
                Cilësi e Garantuar
              </p>
            </div>

            <div>
              <h3 className='text-xl font-bold text-blue-500'>
                TOP
              </h3>
              <p className='mt-1 text-sm text-slate-400'>
                Çmime Konkurruese
              </p>
            </div>

            <div>
              <h3 className='text-xl font-bold text-blue-500'>
                FAST
              </h3>
              <p className='mt-1 text-sm text-slate-400'>
                Transport i Shpejtë
              </p>
            </div>

          </div>
        </div>


        <div className='relative'>
          <div className='absolute -inset-5 rounded-full bg-blue-600/20 blur-3xl'></div>

          <img
            src='https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SRGKj9PNtrP1wlj5OlNY4EnkM8376XTki3f_08TNYwJXYjzeHvNzb0bj0VnWNIiWsSuBtlJWgGENEVNGsBl2D02gXyi2Lfp4a3u_HxwGCQxHmoQkqLd8puOfISFWsemT5Wx8yUeg=s1360-w1360-h1020-rw'
            alt='Vetura sportive'
            className='relative h-[300px] w-full rounded-2xl object-cover shadow-2xl sm:h-[400px] lg:h-[480px]'
          />

          <div className='absolute -bottom-5 left-5 rounded-xl border border-slate-700 bg-slate-800 p-4 shadow-xl'>
            <p className='text-sm text-slate-400'>
              Përmirëso Përvojën Tuaj në Vozitje
            </p>
            <p className='mt-1 font-bold text-white'>
              Autopjesë të Cilësisë së Lartë
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default HeroBanner
