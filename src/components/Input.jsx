
import React from 'react'

function Input({ id, placeholder, value, onChange, label, type = "text", required = false }) {
  return (
    <div className='flex flex-col gap-2'>
      {
        label ? (
          <label htmlFor={id} className='text-sm font-semibold text-slate-800'>
            {label}
          </label>
        ) : null
      }

      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10'
      />
    </div>
  )
}

export default Input
