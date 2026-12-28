
import React from 'react'
import { Link } from 'react-router-dom'
import { CarFront, ArrowLeft, Home } from 'lucide-react'

function NotFounded() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-950 px-6 py-16">
      <div className="max-w-2xl w-full text-center">

        <div className="flex justify-center mb-6">
          <div className="bg-blue-500/10 p-5 rounded-full">
            <CarFront size={55} className="text-blue-500" />
          </div>
        </div>

        <h1 className="text-8xl md:text-9xl font-extrabold text-blue-500 tracking-wider">
          404
        </h1>

        <h2 className="text-2xl md:text-4xl font-bold text-white mt-4">
          Oops! Page Not Found
        </h2>

        <p className="text-gray-400 text-base md:text-lg mt-5 max-w-lg mx-auto leading-relaxed">
          The page you are looking for doesn't exist or may have been moved.
          Don't worry, let's get you back on the road!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">

          <Link
            to="/"
            className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-7 py-3 rounded-lg transition duration-300 w-full sm:w-auto"
          >
            <Home size={20} />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 border border-gray-700 hover:border-blue-500 text-gray-300 hover:text-blue-500 font-semibold px-7 py-3 rounded-lg transition duration-300 w-full sm:w-auto"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>

        </div>

        <p className="text-gray-600 text-sm mt-16">
          © {new Date().getFullYear()} AutoCarParts. All rights reserved.
        </p>

      </div>
    </div>
  )
}

export default NotFounded
