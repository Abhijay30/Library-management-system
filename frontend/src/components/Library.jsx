import React, { useState, useEffect } from 'react'
import { bookService, borrowingService, memberService } from '../services/api'
import BookModal from './BookModal'

function Library() {
  const [books, setBooks] = useState([])
  const [selectedBook, setSelectedBook] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [borrowings, setBorrowings] = useState([])
  const [members, setMembers] = useState([])

  useEffect(() => {
    loadBooks()
    loadMembers()
  }, [])

  const loadBooks = async () => {
    try {
      const response = await bookService.getAll()
      setBooks(response.data)
    } catch (error) {
      console.error('Error loading books:', error)
    }
  }

  const loadMembers = async () => {
    try {
      const response = await memberService.getAll()
      setMembers(response.data)
    } catch (error) {
      console.error('Error loading members:', error)
    }
  }

  const handleBookClick = async (book) => {
    setSelectedBook(book)
    try {
      const response = await borrowingService.getByBook(book.id)
      setBorrowings(response.data)
    } catch (error) {
      console.error('Error loading borrowings:', error)
    }
    setShowModal(true)
  }

  const handleBorrow = async (memberId) => {
    try {
      await borrowingService.borrow(selectedBook.id, memberId)
      const response = await borrowingService.getByBook(selectedBook.id)
      setBorrowings(response.data)
      loadBooks()
    } catch (error) {
      console.error('Error borrowing book:', error)
    }
  }

  const handleReturn = async (borrowingId) => {
    try {
      await borrowingService.return(borrowingId)
      const response = await borrowingService.getByBook(selectedBook.id)
      setBorrowings(response.data)
      loadBooks()
    } catch (error) {
      console.error('Error returning book:', error)
    }
  }

  return (
    <div className="animate-fadeIn">
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-2">Library Collection</h2>
        <p className="text-gray-600">Browse and borrow books from our collection</p>
      </div>

      {books.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-lg text-center">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">No Books Available</h3>
          <p className="text-gray-600">The library is empty. Add some books to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {books.map((book, index) => (
            <div
              key={book.id}
              onClick={() => handleBookClick(book)}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 overflow-hidden animate-fadeIn"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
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
                <div className={`absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center ${book.imageUrl ? 'hidden' : ''}`}>
                  <div className="text-white text-6xl">📖</div>
                </div>
                {book.availableCopies === 0 && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    Unavailable
                  </div>
                )}
                {book.availableCopies > 0 && (
                  <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    {book.availableCopies} Available
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800 mb-1 line-clamp-2">{book.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-1">{book.author}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && selectedBook && (
        <BookModal
          book={selectedBook}
          borrowings={borrowings}
          members={members}
          onClose={() => setShowModal(false)}
          onBorrow={handleBorrow}
          onReturn={handleReturn}
        />
      )}
    </div>
  )
}

export default Library
