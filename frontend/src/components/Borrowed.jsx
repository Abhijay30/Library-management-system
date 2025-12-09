import React, { useState, useEffect } from 'react'
import { borrowingService } from '../services/api'

function Borrowed() {
  const [borrowings, setBorrowings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadBorrowings()
  }, [])

  const loadBorrowings = async () => {
    try {
      const response = await borrowingService.getActive()
      setBorrowings(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error loading borrowings:', error)
      setLoading(false)
    }
  }

  const handleReturn = async (borrowingId) => {
    if (window.confirm('Mark this book as returned?')) {
      try {
        await borrowingService.return(borrowingId)
        loadBorrowings()
      } catch (error) {
        console.error('Error returning book:', error)
      }
    }
  }

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString()
  }

  const getDaysRemaining = (dueDate) => {
    const today = new Date()
    const due = new Date(dueDate)
    const diffTime = due - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  return (
    <div className="animate-fadeIn">
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-2">Borrowed Books</h2>
        <p className="text-gray-600">Track all currently borrowed books and their due dates</p>
      </div>

      {borrowings.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-lg text-center">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">No Books Borrowed</h3>
          <p className="text-gray-600">All books are currently available in the library</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {borrowings.map((borrowing, index) => {
            const daysRemaining = getDaysRemaining(borrowing.dueDate)
            const overdue = isOverdue(borrowing.dueDate)
            
            return (
              <div
                key={borrowing.id}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 overflow-hidden animate-fadeIn ${
                  overdue ? 'border-red-300' : daysRemaining <= 2 ? 'border-yellow-300' : 'border-gray-100'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex">
                  {/* Book Visual */}
                  <div className="w-32 h-full relative overflow-hidden">
                    {borrowing.bookImageUrl ? (
                      <img 
                        src={borrowing.bookImageUrl} 
                        alt={borrowing.bookTitle}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none'
                          e.target.nextSibling.style.display = 'flex'
                        }}
                      />
                    ) : null}
                    <div className={`absolute inset-0 flex items-center justify-center text-5xl ${
                      overdue 
                        ? 'bg-gradient-to-br from-red-400 to-red-600' 
                        : daysRemaining <= 2 
                        ? 'bg-gradient-to-br from-yellow-400 to-orange-500' 
                        : 'bg-gradient-to-br from-indigo-500 to-purple-600'
                    } ${borrowing.bookImageUrl ? 'hidden' : ''}`}>
                      📖
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-800 mb-1">{borrowing.bookTitle}</h3>
                        <div className="flex items-center gap-2 mb-3">
                          <div className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                            👤 {borrowing.memberName}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleReturn(borrowing.id)}
                        className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        ✓ Mark as Returned
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-500 mb-1">Borrowed Date</p>
                        <p className="font-semibold text-gray-800">
                          📅 {new Date(borrowing.borrowDate).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </p>
                      </div>

                      <div className={`p-4 rounded-lg ${
                        overdue 
                          ? 'bg-red-50' 
                          : daysRemaining <= 2 
                          ? 'bg-yellow-50' 
                          : 'bg-blue-50'
                      }`}>
                        <p className="text-sm text-gray-500 mb-1">Due Date</p>
                        <p className={`font-semibold ${
                          overdue 
                            ? 'text-red-700' 
                            : daysRemaining <= 2 
                            ? 'text-yellow-700' 
                            : 'text-blue-700'
                        }`}>
                          📅 {new Date(borrowing.dueDate).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </p>
                      </div>

                      <div className={`p-4 rounded-lg ${
                        overdue 
                          ? 'bg-red-100' 
                          : daysRemaining <= 2 
                          ? 'bg-yellow-100' 
                          : 'bg-green-50'
                      }`}>
                        <p className="text-sm text-gray-500 mb-1">Status</p>
                        <p className={`font-bold text-lg ${
                          overdue 
                            ? 'text-red-700' 
                            : daysRemaining <= 2 
                            ? 'text-yellow-700' 
                            : 'text-green-700'
                        }`}>
                          {overdue 
                            ? `⚠️ ${Math.abs(daysRemaining)} days overdue!` 
                            : daysRemaining === 0 
                            ? '⏰ Due today!' 
                            : daysRemaining === 1 
                            ? '⏰ Due tomorrow' 
                            : `✓ ${daysRemaining} days left`
                          }
                        </p>
                      </div>
                    </div>

                    {overdue && (
                      <div className="mt-4 bg-red-100 border-2 border-red-300 rounded-lg p-3 flex items-center gap-2">
                        <span className="text-2xl">⚠️</span>
                        <p className="text-red-800 font-semibold">
                          This book is overdue! Please contact the member to return it.
                        </p>
                      </div>
                    )}

                    {!overdue && daysRemaining <= 2 && (
                      <div className="mt-4 bg-yellow-100 border-2 border-yellow-300 rounded-lg p-3 flex items-center gap-2">
                        <span className="text-2xl">⏰</span>
                        <p className="text-yellow-800 font-semibold">
                          Due soon! Consider sending a reminder to the member.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Summary Stats */}
      {borrowings.length > 0 && (
        <div className="mt-8 grid grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg">
            <p className="text-sm opacity-90 mb-1">Total Borrowed</p>
            <p className="text-4xl font-bold">{borrowings.length}</p>
          </div>
          
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white p-6 rounded-2xl shadow-lg">
            <p className="text-sm opacity-90 mb-1">Due Soon (≤2 days)</p>
            <p className="text-4xl font-bold">
              {borrowings.filter(b => !isOverdue(b.dueDate) && getDaysRemaining(b.dueDate) <= 2).length}
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-red-500 to-pink-600 text-white p-6 rounded-2xl shadow-lg">
            <p className="text-sm opacity-90 mb-1">Overdue</p>
            <p className="text-4xl font-bold">
              {borrowings.filter(b => isOverdue(b.dueDate)).length}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Borrowed
