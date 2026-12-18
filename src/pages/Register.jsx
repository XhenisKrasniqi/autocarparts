
import React, { useState } from 'react'
import Input from '../components/Input'
import Button from '../components/Button'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const createAccount = (event) => {
    event.preventDefault()

    if (password !== confirmPassword) {
      alert('Passwords do not match')
      return
    }

    fetch(`http://localhost:5002/users?email=${encodeURIComponent(email.trim())}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
      })
      .then((users) => {
        if (users.length > 0) {
          alert('Email already exists')
          return
        }

        const newUser = {
          name: name.trim(),
          email: email.trim(),
          password: password
        }

        return fetch('http://localhost:5002/users', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(newUser)
        })
      })
      .then((response) => {
        if (response && !response.ok) {
          throw new Error('Failed to create account')
        }

        if (response) {
          alert('Account created successfully!')

          setName('')
          setEmail('')
          setPassword('')
          setConfirmPassword('')
        }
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
        onSubmit={createAccount}
      >
        <h1 className='text-3xl font-extrabold tracking-tight text-slate-900'>
          Create an Account
        </h1>

        <p className='mt-2 text-sm leading-6 text-slate-500'>
          Register to access exclusive features
        </p>

        <div className='mt-8 flex flex-col gap-5'>
          <Input
            id="name"
            type='text'
            label="Full name"
            placeholder="John Doe"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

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

          <Input
            id="confirm-password"
            type='password'
            label="Confirm Password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
          />

          <div className='pt-3'>
            <Button type='submit'>
              Register
            </Button>
          </div>
        </div>

        <div className='mt-8 border-t border-slate-100 pt-6 text-center'>
          <p className='text-sm text-slate-500'>
            Already have an account?
            <a
              href='/login'
              className='ml-1 font-semibold text-blue-600 transition-colors hover:text-blue-700'
            >
              Login
            </a>
          </p>
        </div>
      </form>
    </main>
  )
}

export default Register
