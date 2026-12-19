
import React, { useState } from 'react'
import Input from '../components/Input'
import Button from '../components/Button'
import { useNavigate } from 'react-router-dom'

function LogIn() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const loginAccount = (event) => {
    event.preventDefault()

    fetch(`http://localhost:5002/users?email=${encodeURIComponent(email.trim())}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
      })
      .then((users) => {
        const user = users.find((user) => user.password === password)

        if (!user) {
          alert('Incorrect email or password')
          return
        }

        alert(`Welcome back, ${user.name}!`)

        setEmail('')
        setPassword('')

        navigate('/')
      })
      .catch((error) => {
        console.error(error)
        alert('Something went wrong. Please try again.')
      })
  }

  return (
    <main className='flex flex-1 items-center justify-center bg-slate-50 px-6 py-16 sm:px-10 lg:px-16'>
      <form
        className='w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50 sm:p-10'
        onSubmit={loginAccount}
      >
        <h1 className='text-3xl font-extrabold tracking-tight text-slate-900'>
          Welcome Back
        </h1>

        <p className='mt-2 text-sm leading-6 text-slate-500'>
          Login to access your account and explore our marketplace.
        </p>

        <div className='mt-8 flex flex-col gap-5'>
          <Input
            id="email"
            type='email'
            label="Email address"
            placeholder="john@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <Input
            id="password"
            type='password'
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <div className='flex'>
            <a
              href='#'
              className='text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700'
            >
              Forgot password?
            </a>
          </div>

          <div className='pt-3'>
            <Button type='submit'>
              Login
            </Button>
          </div>
        </div>

        <div className='mt-8 border-t border-slate-100 pt-6 text-center'>
          <p className='text-sm text-slate-500'>
            Don't have an account?
            <a
              href='/register'
              className='ml-1 font-semibold text-blue-600 transition-colors hover:text-blue-700'
            >
              Register
            </a>
          </p>
        </div>
      </form>
    </main>
  )
}

export default LogIn
