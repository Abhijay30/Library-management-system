import React, { useState } from 'react'

function BookModal({ book, borrowings, members, onClose, onBorrow, onReturn }) {
  const [selectedMember, setSelectedMember] = useState('')
  const [showBorrowForm, setShowBorrowForm] = useState(false)

  const activeBorrowings = borrowings.filter(b => !b.returned)
  const pastBorrowings = borrowings.filter(b => b.returned)

  const handleBorrow = () => {
    if (selectedMember) {
      onBorrow(parseInt(selectedMember))
      setSelectedMember('')
      setShowBorrowForm(false)
    }
  }

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-slideDown">
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-t-3xl flex justify-between items-center">
          <h2 className="text-3xl font-bold">Book Details</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-8">
          <div className="flex gap-8 mb-8">
            <div className="w-48 h-64 rounded-2xl shadow-2xl flex-shrink-0 overflow-hidden">
              {book.imageUrl ? (
                <img 
                  src={book.imageUrl} 
                  alt={book.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
              ) : null}
              <div className={`w-full h-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center ${book.imageUrl ? 'hidden' : ''}`}>
                <div className="text-white text-8xl">📖</div>
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="text-3xl font-bold text-gray-800 mb-2">{book.title}</h3>
              <p className="text-xl text-gray-600 mb-4">by {book.author}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                {book.isbn && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-500">ISBN</p>
                    <p className="font-semibold text-gray-800">{book.isbn}</p>
                  </div>
                )}
                {book.publishedDate && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-500">Published</p>
                    <p className="font-semibold text-gray-800">{new Date(book.publishedDate).toLocaleDateString()}</p>
                  </div>
                )}
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-500">Total Copies</p>
                  <p className="font-semibold text-gray-800">{book.totalCopies}</p>
                </div>
                <div className={`p-3 rounded-lg ${book.availableCopies > 0 ? 'bg-green-50' : 'bg-red-50'}`}>
                  <p className="text-sm text-gray-500">Available</p>
                  <p className={`font-semibold ${book.availableCopies > 0 ? 'text-green-700' : 'text-red-700'}`}>
                    {book.availableCopies} copies
                  </p>
                </div>
              </div>

              {book.description && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Description</p>
                  <p className="text-gray-700 leading-relaxed">{book.description}</p>
                </div>
              )}
            </div>
          </div>

          <div className="border-t pt-6">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-2xl font-bold text-gray-800">Borrowing History</h4>
              {book.availableCopies > 0 && (
                <button
                  onClick={() => setShowBorrowForm(!showBorrowForm)}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg"
                >
                  {showBorrowForm ? 'Cancel' : '+ Borrow Book'}
                </button>
              )}
            </div>

            {showBorrowForm && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl mb-6 border-2 border-green-200">
                <h5 className="font-semibold text-gray-800 mb-3">Select Member</h5>
                <div className="flex gap-3">
                  <select
                    value={selectedMember}
                    onChange={(e) => setSelectedMember(e.target.value)}
                    className="flex-1 border-2 border-green-300 p-3 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
                  >
                    <option value="">Choose a member...</option>
                    {members.filter(m => m.active).map(member => (
                      <option key={member.id} value={member.id}>
                        {member.name} ({member.email})
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={handleBorrow}
                    disabled={!selectedMember}
                    className="bg-gradient-to-r from-green-600 to-emerald-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                  >
                    Confirm Borrow
                  </button>
                </div>
                <p className="text-sm text-gray-600 mt-2">📅 Due date will be 1 week from today</p>
              </div>
            )}

            {activeBorrowings.length > 0 && (
              <div className="mb-6">
                <h5 className="font-semibold text-gray-700 mb-3 flex items-center">
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm mr-2">
                    Currently Borrowed
                  </span>
                </h5>
                <div className="space-y-3">
                  {activeBorrowings.map(borrowing => (
                    <div key={borrowing.id} className="bg-yellow-50 border-2 border-yellow-200 p-4 rounded-xl flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-gray-800">{borrowing.memberName}</p>
                        <p className="text-sm text-gray-600">
                          Borrowed: {new Date(borrowing.borrowDate).toLocaleDateString()}
                        </p>
                        <p className={`text-sm font-medium ${isOverdue(borrowing.dueDate) ? 'text-red-600' : 'text-gray-600'}`}>
                          Due: {new Date(borrowing.dueDate).toLocaleDateString()}
                          {isOverdue(borrowing.dueDate) && ' ⚠️ OVERDUE'}
                        </p>
                      </div>
                      <button
                        onClick={() => onReturn(borrowing.id)}
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg"
                      >
                        Mark as Returned
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pastBorrowings.length > 0 && (
              <div>
                <h5 className="font-semibold text-gray-700 mb-3 flex items-center">
                  <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm mr-2">
                    Past Borrowings
                  </span>
                </h5>
                <div className="space-y-2">
                  {pastBorrowings.map(borrowing => (
                    <div key={borrowing.id} className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-semibold text-gray-800">{borrowing.memberName}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(borrowing.borrowDate).toLocaleDateString()} - {new Date(borrowing.returnDate).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {borrowings.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>No borrowing history yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookModal
