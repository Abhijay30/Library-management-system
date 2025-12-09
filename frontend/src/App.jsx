import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import Books from './components/Books'
import Members from './components/Members'
import Library from './components/Library'
import Borrowed from './components/Borrowed'

function Navigation() {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path
  
  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-2xl">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-lg">
              <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Library Management</h1>
          </div>
          <div className="flex space-x-2">
            <Link 
              to="/" 
              className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 ${
                isActive('/') 
                  ? 'bg-white text-indigo-600 shadow-lg transform scale-105' 
                  : 'bg-white/10 hover:bg-white/20 backdrop-blur-sm'
              }`}
            >
              📖 Library
            </Link>
            <Link 
              to="/borrowed" 
              className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 ${
                isActive('/borrowed') 
                  ? 'bg-white text-indigo-600 shadow-lg transform scale-105' 
                  : 'bg-white/10 hover:bg-white/20 backdrop-blur-sm'
              }`}
            >
              📋 Borrowed
            </Link>
            <Link 
              to="/books" 
              className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 ${
                isActive('/books') 
                  ? 'bg-white text-indigo-600 shadow-lg transform scale-105' 
                  : 'bg-white/10 hover:bg-white/20 backdrop-blur-sm'
              }`}
            >
              📚 Manage Books
            </Link>
            <Link 
              to="/members" 
              className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 ${
                isActive('/members') 
                  ? 'bg-white text-purple-600 shadow-lg transform scale-105' 
                  : 'bg-white/10 hover:bg-white/20 backdrop-blur-sm'
              }`}
            >
              👥 Members
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
        <Navigation />
        <main className="container mx-auto px-6 py-8">
          <Routes>
            <Route path="/" element={<Library />} />
            <Route path="/borrowed" element={<Borrowed />} />
            <Route path="/books" element={<Books />} />
            <Route path="/members" element={<Members />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
