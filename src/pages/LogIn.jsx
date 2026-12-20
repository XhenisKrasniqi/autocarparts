
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'

import Input from '../components/Input'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'

function LogIn() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)

  const [errors, setErrors] = useState({})
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validate empty fields
    const newErrors = {}

    if (!email.trim()) {
      newErrors.email = 'This field must be filled!'
    }

    if (!password.trim()) {
      newErrors.password = 'This field must be filled!'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    try {
      // Find user by email
      const response = await fetch(
        `http://localhost:5002/users?email=${encodeURIComponent(email.trim())}`
      )

      if (!response.ok) {
        throw new Error('Could not connect to server.')
      }

      const users = await response.json()

      // Check email and password
      const loggedInUser = users.find(
        (user) => user.password === password
      )

      if (!loggedInUser) {
        setErrorMessage(
          'Incorrect email or password. Please try again.'
        )
        return
      }

      // Clear inputs
      setEmail('')
      setPassword('')
      setErrors({})
      setShowPassword(false)

      // Navigate to Home
      navigate('/')

    } catch (error) {
      setErrorMessage(
        'Something went wrong. Please try again later.'
      )
    }
  }

  return (
    <>
      <main className='flex flex-1 items-center justify-center bg-slate-50 px-6 py-16 sm:px-10 lg:px-16'>

        <form
          onSubmit={handleSubmit}
          noValidate
          className='w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50 sm:p-10'
        >

          {/* Header */}
          <div className='mb-8 text-center'>
            <h1 className='text-3xl font-bold text-slate-900'>
              Welcome Back
            </h1>

            <p className='mt-3 text-sm text-slate-500'>
              Login to your AutoCarParts account.
            </p>
          </div>

          <div className='space-y-5'>

            {/* Email */}
            <div>
              <Input
                id='email'
                label='Email Address'
                type='email'
                placeholder='Enter your email'
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setErrors((prev) => ({
                    ...prev,
                    email: '',
                  }))
                }}
              />

              {errors.email && (
                <p className='mt-1 text-xs text-red-600'>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor='password'
                className='mb-2 block text-sm font-medium text-slate-700'
              >
                Password
              </label>

              <div className='relative'>
                <input
                  id='password'
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Enter your password'
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setErrors((prev) => ({
                      ...prev,
                      password: '',
                    }))
                  }}
                  className='w-full rounded-xl border border-slate-300 px-4 py-3 pr-12 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                />

                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                  className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-blue-600'
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {errors.password && (
                <p className='mt-1 text-xs text-red-600'>
                  {errors.password}
                </p>
              )}
            </div>

          </div>

          {/* Submit Button */}
          <div className='mt-8'>
            <Button type='submit' className='w-full'>
              Login
            </Button>
          </div>

          {/* Register Link */}
          <p className='mt-6 text-center text-sm text-slate-500'>
            Don't have an account?{' '}
            <Link
              to='/register'
              className='font-semibold text-blue-600 hover:text-blue-700'
            >
              Create Account
            </Link>
          </p>

        </form>
      </main>

      {/* Error Modal */}
      {errorMessage && (
        <ErrorMessage
          message={errorMessage}
          onClose={() => setErrorMessage('')}
        />
      )}
    </>
  )
}

export default LogIn
