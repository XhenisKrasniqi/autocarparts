
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'

import Input from '../components/Input'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'

function Register() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [errors, setErrors] = useState({})
  const [errorMessage, setErrorMessage] = useState('')

  // Password requirements
  const passwordRequirements = [
    {
      label: 'At least 8 characters',
      valid: password.length >= 8,
    },
    {
      label: 'At least 1 number',
      valid: /[0-9]/.test(password),
    },
    {
      label: 'At least 1 special character (!@#$%)',
      valid: /[^A-Za-z0-9]/.test(password),
    },
    {
      label: 'At least 1 uppercase letter',
      valid: /[A-Z]/.test(password),
    },
    {
      label: 'At least 1 lowercase letter',
      valid: /[a-z]/.test(password),
    },
  ]

  const isPasswordValid = passwordRequirements.every(
    (requirement) => requirement.valid
  )

  // Register function
  const handleSubmit = async (e) => {
    e.preventDefault()

    const newErrors = {}

    if (!name.trim()) {
      newErrors.name = 'This field must be filled!'
    }

    if (!email.trim()) {
      newErrors.email = 'This field must be filled!'
    }

    if (!password.trim()) {
      newErrors.password = 'This field must be filled!'
    }

    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = 'This field must be filled!'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    if (!isPasswordValid) {
      setErrorMessage(
        'Your password does not meet all the requirements.'
      )
      return
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please try again.')
      return
    }

    try {
      // Check if email already exists
      const checkResponse = await fetch(
        `http://localhost:5002/users?email=${encodeURIComponent(email.trim())}`
      )

      if (!checkResponse.ok) {
        throw new Error('Could not check email.')
      }

      const users = await checkResponse.json()

      if (users.length > 0) {
        setErrorMessage('This email is already registered!')
        return
      }

      // Create new user
      const response = await fetch('http://localhost:5002/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password: password,
        }),
      })

      if (!response.ok) {
        throw new Error('Registration failed.')
      }

      // Clear all inputs
      setName('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setErrors({})

      // Navigate to Login
      navigate('/login')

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


          <div className='mb-8 text-center'>
            <h1 className='text-3xl font-bold text-slate-900'>
              Create an Account
            </h1>

            <p className='mt-3 text-sm text-slate-500'>
              Join AutoCarParts and find the right parts for your car.
            </p>
          </div>

          <div className='space-y-5'>


            <div>
              <Input
                id='name'
                label='Full Name'
                placeholder='Enter your full name'
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  setErrors((prev) => ({
                    ...prev,
                    name: '',
                  }))
                }}
              />

              {errors.name && (
                <p className='mt-1 text-xs text-red-600'>
                  {errors.name}
                </p>
              )}
            </div>

 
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
                  placeholder='Create a strong password'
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
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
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


              <div className='mt-3 space-y-1'>
                <p className='mb-2 text-xs font-semibold text-slate-600'>
                  Password must contain:
                </p>

                {passwordRequirements.map((requirement, index) => (
                  <p
                    key={index}
                    className={`flex items-center gap-2 text-xs ${
                      requirement.valid
                        ? 'text-green-600'
                        : 'text-slate-400'
                    }`}
                  >
                    <span>
                      {requirement.valid ? '✓' : '○'}
                    </span>

                    {requirement.label}
                  </p>
                ))}
              </div>
            </div>


            <div>
              <label
                htmlFor='confirmPassword'
                className='mb-2 block text-sm font-medium text-slate-700'
              >
                Confirm Password
              </label>

              <div className='relative'>
                <input
                  id='confirmPassword'
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder='Confirm your password'
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value)
                    setErrors((prev) => ({
                      ...prev,
                      confirmPassword: '',
                    }))
                  }}
                  className='w-full rounded-xl border border-slate-300 px-4 py-3 pr-12 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                />

                <button
                  type='button'
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                  className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-blue-600'
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className='mt-1 text-xs text-red-600'>
                  {errors.confirmPassword}
                </p>
              )}
            </div>

          </div>


          <div className='mt-8'>
            <Button type='submit' className='w-full'>
              Create Account
            </Button>
          </div>

  
          <p className='mt-6 text-center text-sm text-slate-500'>
            Already have an account?{' '}
            <Link
              to='/login'
              className='font-semibold text-blue-600 hover:text-blue-700'
            >
              Login
            </Link>
          </p>

        </form>
      </main>


      {errorMessage && (
        <ErrorMessage
          message={errorMessage}
          onClose={() => setErrorMessage('')}
        />
      )}
    </>
  )
}

export default Register
