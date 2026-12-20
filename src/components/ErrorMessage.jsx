
import React from 'react'

function ErrorMessage({ message, onClose }) {
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4'>
      <div className='w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl animate-in fade-in zoom-in duration-200'>

        <div className='mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100'>
          <span className='text-3xl font-bold text-red-600'>!</span>
        </div>

        <h2 className='text-2xl font-bold text-slate-900'>
          Something went wrong!
        </h2>

        <p className='mt-3 text-sm leading-6 text-slate-500'>
          {message}
        </p>

        <button
          type='button'
          onClick={onClose}
          className='mt-7 w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700'
        >
          Close
        </button>

      </div>
    </div>
  )
}

export default ErrorMessage
