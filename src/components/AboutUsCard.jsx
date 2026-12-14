import React from 'react'
import {
  ShieldCheck,
  Truck,
  Award,
  Headphones,
  Target,
  Eye,
} from 'lucide-react'

function AboutUsCard() {
  return (
    <div>
              <section className='bg-slate-50 py-20'>
        <div className='mx-auto max-w-6xl px-4'>

          <div className='mb-12 text-center'>
            <span className='font-semibold uppercase tracking-wider text-blue-600'>
              Qëllimi Ynë
            </span>

            <h2 className='mt-3 text-3xl font-bold text-slate-900 sm:text-4xl'>
              Misioni dhe Vizioni
            </h2>

            <p className='mx-auto mt-4 max-w-2xl text-slate-500'>
              Përkushtimi ynë është të ofrojmë një përvojë sa më të mirë
              për çdo person që zgjedh AutoCarParts.
            </p>
          </div>

          <div className='grid gap-8 md:grid-cols-2'>

            <div className='rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg'>
              <div className='flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600'>
                <Target size={30} />
              </div>

              <h3 className='mt-6 text-2xl font-bold text-slate-900'>
                Misioni Ynë
              </h3>

              <p className='mt-4 leading-7 text-slate-600'>
                Misioni ynë është të ofrojmë autopjesë dhe aksesorë
                cilësorë, me çmime të përballueshme dhe një shërbim
                të besueshëm. Synojmë ta bëjmë blerjen sa më të lehtë
                dhe praktike për klientët tanë.
              </p>
            </div>

            <div className='rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg'>
              <div className='flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600'>
                <Eye size={30} />
              </div>

              <h3 className='mt-6 text-2xl font-bold text-slate-900'>
                Vizioni Ynë
              </h3>

              <p className='mt-4 leading-7 text-slate-600'>
                Vizioni ynë është të bëhemi një nga platformat
                më të besueshme për blerjen e autopjesëve,
                duke ofruar vazhdimisht produkte të reja,
                shërbim cilësor dhe një përvojë moderne blerjeje.
              </p>
            </div>

          </div>
        </div>
      </section>

 
      <section className='mx-auto max-w-6xl px-4 py-20'>

        <div className='text-center'>
          <span className='font-semibold uppercase tracking-wider text-blue-600'>
            Përparësitë Tona
          </span>

          <h2 className='mt-3 text-3xl font-bold text-slate-900 sm:text-4xl'>
            Pse të Na Zgjidhni Ne?
          </h2>

          <p className='mx-auto mt-4 max-w-2xl text-slate-500'>
            Ne përpiqemi t'ju ofrojmë gjithçka që ju nevojitet
            për një përvojë sa më të mirë blerjeje.
          </p>
        </div>

        <div className='mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>

          {[
            {
              icon: ShieldCheck,
              title: 'Cilësi e Garantuar',
              text: 'Produkte të përzgjedhura për nevojat e automjetit tuaj.'
            },
            {
              icon: Truck,
              title: 'Transport i Shpejtë',
              text: 'Dërgesa të shpejta dhe të sigurta deri te ju.'
            },
            {
              icon: Award,
              title: 'Çmime Konkurruese',
              text: 'Produkte cilësore me çmime të arsyeshme.'
            },
            {
              icon: Headphones,
              title: 'Mbështetje',
              text: 'Jemi këtu për tju ndihmuar gjatë blerjes.'
            }
          ].map((item, index) => {
            const Icon = item.icon

            return (
              <div
                key={index}
                className='rounded-xl border border-slate-200 p-6 text-center transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg'
              >
                <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600'>
                  <Icon size={30} />
                </div>

                <h3 className='mt-5 font-bold text-slate-900'>
                  {item.title}
                </h3>

                <p className='mt-3 text-sm leading-6 text-slate-500'>
                  {item.text}
                </p>
              </div>
            )
          })}

        </div>
      </section>
    </div>
  )
}

export default AboutUsCard