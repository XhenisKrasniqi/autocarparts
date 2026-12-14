
import React from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Truck,
  Award,
  Headphones,
  Target,
  Eye,
  Users,
  ShoppingBag
} from 'lucide-react'
import AboutUsCard from '../components/AboutUsCard'

function AboutUs() {
  return (
    <div className='bg-white'>


      <section className='bg-slate-900 text-white'>
        <div className='mx-auto max-w-6xl px-4 py-20 text-center md:py-28'>

          <span className='rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-400'>
            Rreth Nesh
          </span>

          <h1 className='mt-6 text-4xl font-extrabold sm:text-5xl lg:text-6xl'>
            Mirësevini në
            <span className='block text-blue-500'>
              AutoCarParts
            </span>
          </h1>

          <p className='mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg'>
            Destinacioni juaj për autopjesë dhe aksesorë cilësorë.
            Ne ju ndihmojmë të gjeni produktet e duhura për makinën tuaj,
            me cilësi të lartë dhe çmime konkurruese.
          </p>

          <Link
            to='/products'
            className='mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700'
          >
            <ShoppingBag size={20} />
            Shiko Produktet
          </Link>

        </div>
      </section>


      <section className='mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2'>

        <div className='relative'>
          <img
            src='https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=85'
            alt='Pjesë dhe pajisje për vetura'
            className='h-[350px] w-full rounded-2xl object-cover shadow-xl md:h-[450px]'
          />

          <div className='absolute -bottom-6 right-5 rounded-xl bg-blue-600 p-5 text-white shadow-xl sm:right-8'>
            <p className='text-2xl font-bold'>AutoParts</p>
            <p className='mt-1 text-sm'>Cilësi dhe Besueshmëri</p>
          </div>
        </div>

        <div>
          <span className='font-semibold uppercase tracking-wider text-blue-600'>
            Kush Jemi Ne?
          </span>

          <h2 className='mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl'>
            Më shumë se një dyqan për autopjesë
          </h2>

          <p className='mt-6 leading-7 text-slate-600'>
            AutoCarParts është një platformë e dedikuar për të gjithë
            ata që kërkojnë autopjesë dhe aksesorë për automjetet e tyre.
            Qëllimi ynë është t'ju ofrojmë një përvojë të lehtë dhe
            të sigurt gjatë blerjes.
          </p>

          <p className='mt-4 leading-7 text-slate-600'>
            Ne synojmë të sjellim produkte cilësore, çmime të
            arsyeshme dhe shërbim të mirë për çdo klient.
            Pavarësisht nëse kërkoni pjesë të brendshme apo të jashtme,
            këtu mund të gjeni atë që ju nevojitet.
          </p>

          <div className='mt-8 grid grid-cols-2 gap-5'>

            <div className='rounded-xl bg-slate-50 p-5'>
              <ShieldCheck className='text-blue-600' size={30} />
              <h3 className='mt-3 font-bold text-slate-900'>
                Cilësi
              </h3>
              <p className='mt-1 text-sm text-slate-500'>
                Produkte të përzgjedhura.
              </p>
            </div>

            <div className='rounded-xl bg-slate-50 p-5'>
              <Users className='text-blue-600' size={30} />
              <h3 className='mt-3 font-bold text-slate-900'>
                Klientët
              </h3>
              <p className='mt-1 text-sm text-slate-500'>
                Kënaqësia juaj është prioritet.
              </p>
            </div>

          </div>
        </div>

      </section>

      <AboutUsCard />


      <section className='bg-slate-900 px-4 py-16 text-center text-white'>

        <h2 className='text-3xl font-bold sm:text-4xl'>
          Gati të Përmirësoni Veturen Tuaj?
        </h2>

        <p className='mx-auto mt-4 max-w-xl leading-7 text-slate-400'>
          Zbuloni koleksionin tonë të autopjesëve dhe gjeni
          produktet që i përshtaten makinës suaj.
        </p>

        <Link
          to='/products'
          className='mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white transition hover:bg-blue-700'
        >
          Eksploro Produktet
          <ShoppingBag size={20} />
        </Link>

      </section>

    </div>
        
  )
}


export default AboutUs
