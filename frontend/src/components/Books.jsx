import React, { useState, useEffect } from 'react'
import { bookService, uploadService } from '../services/api'

function Books() {
  const [books, setBooks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    publishedDate: '',
    totalCopies: '',
    availableCopies: '',
    description: '',
    imageUrl: ''
  })

  useEffect(() => {
    loadBooks()
  }, [])

  const loadBooks = async () => {
    try {
      const response = await bookService.getAll()
      setBooks(response.data)
    } catch (error) {
      console.error('Error loading books:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingBook) {
        await bookService.update(editingBook.id, formData)
      } else {
        await bookService.create(formData)
      }
      loadBooks()
      resetForm()
    } catch (error) {
      console.error('Error saving book:', error)
    }
  }

  const handleEdit = (book) => {
    setEditingBook(book)
    setFormData(book)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookService.delete(id)
        loadBooks()
      } catch (error) {
        console.error('Error deleting book:', error)
        if (error.response && error.response.data) {
          alert(error.response.data)
        } else {
          alert('Failed to delete book. It may have borrowing records.')
        }
      }
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB')
      return
    }

    setUploading(true)
    try {
      const response = await uploadService.uploadBookCover(file)
      setFormData({...formData, imageUrl: response.data.imageUrl})
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('Failed to upload image. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      isbn: '',
      publishedDate: '',
      totalCopies: '',
      availableCopies: '',
      description: '',
      imageUrl: ''
    })
    setEditingBook(null)
    setShowForm(false)
  }

  return (
    <div className="animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Book Collection</h2>
          <p className="text-gray-600">Manage your library's book inventory</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className={`px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-200 transform hover:scale-105 ${
            showForm 
              ? 'bg-gray-500 hover:bg-gray-600 text-white' 
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white'
          }`}
        >
          {showForm ? '✕ Cancel' : '+ Add New Book'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-8 rounded-2xl shadow-2xl mb-8 border border-gray-100 animate-slideDown">
          <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">
              {editingBook ? '✎' : '+'}
            </span>
            {editingBook ? 'Edit Book' : 'Add New Book'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="border-2 border-gray-200 p-3 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
              required
            />
            <input
              type="text"
              placeholder="Author"
              value={formData.author}
              onChange={(e) => setFormData({...formData, author: e.target.value})}
              className="border-2 border-gray-200 p-3 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
              required
            />
            <input
              type="text"
              placeholder="ISBN"
              value={formData.isbn}
              onChange={(e) => setFormData({...formData, isbn: e.target.value})}
              className="border-2 border-gray-200 p-3 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
            />
            <input
              type="date"
              placeholder="Published Date"
              value={formData.publishedDate}
              onChange={(e) => setFormData({...formData, publishedDate: e.target.value})}
              className="border-2 border-gray-200 p-3 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
            />
            <input
              type="number"
              placeholder="Total Copies"
              value={formData.totalCopies}
              onChange={(e) => setFormData({...formData, totalCopies: e.target.value})}
              className="border-2 border-gray-200 p-3 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
            />
            <input
              type="number"
              placeholder="Available Copies"
              value={formData.availableCopies}
              onChange={(e) => setFormData({...formData, availableCopies: e.target.value})}
              className="border-2 border-gray-200 p-3 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
            />
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Book Cover Image</label>
              <div className="flex gap-3">
                <div className="flex-1">
                  <input
                    type="url"
                    placeholder="Or paste image URL"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                    className="w-full border-2 border-gray-200 p-3 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                  />
                </div>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                    disabled={uploading}
                  />
                  <label
                    htmlFor="file-upload"
                    className={`cursor-pointer bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all shadow-md inline-flex items-center gap-2 ${
                      uploading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {uploading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Uploading...
                      </>
                    ) : (
                      <>
                        📁 Upload Image
                      </>
                    )}
                  </label>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-1">Upload from your computer or paste an image URL (Max 5MB, JPG/PNG/GIF)</p>
            </div>
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="border-2 border-gray-200 p-3 rounded-lg col-span-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
              rows="3"
            />
            {formData.imageUrl && (
              <div className="col-span-2 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-200">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <img 
                      src={formData.imageUrl} 
                      alt="Book cover preview" 
                      className="h-48 w-32 rounded-lg shadow-lg object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.nextSibling.style.display = 'flex'
                      }}
                    />
                    <div className="h-48 w-32 rounded-lg shadow-lg bg-gradient-to-br from-red-400 to-red-600 items-center justify-center text-white font-semibold text-center p-4" style={{display: 'none'}}>
                      ⚠️ Failed to load image
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-700 mb-2">✓ Image Preview</p>
                    <p className="text-xs text-gray-600 mb-3">This is how your book cover will appear</p>
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, imageUrl: ''})}
                      className="text-sm text-red-600 hover:text-red-700 font-medium"
                    >
                      🗑 Remove Image
                    </button>
                  </div>
                </div>
              </div>
            )}
            <div className="col-span-2 flex gap-3 pt-2">
              <button type="submit" className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                {editingBook ? '✓ Update Book' : '+ Create Book'}
              </button>
              <button type="button" onClick={resetForm} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-6">
        {books.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl shadow-lg text-center">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Books Yet</h3>
            <p className="text-gray-600">Start building your library by adding your first book!</p>
          </div>
        ) : (
          books.map((book, index) => (
            <div 
              key={book.id} 
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 transform hover:-translate-y-1 animate-fadeIn"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-20 rounded-lg shadow-lg overflow-hidden flex-shrink-0">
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
                      <div className={`bg-gradient-to-br from-indigo-500 to-purple-600 text-white w-full h-full flex items-center justify-center text-2xl font-bold ${book.imageUrl ? 'hidden' : ''}`}>
                        📖
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-800 mb-1">{book.title}</h3>
                      <p className="text-gray-600 font-medium mb-3">by {book.author}</p>
                      <div className="flex flex-wrap gap-3 mb-3">
                        {book.isbn && (
                          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                            📋 ISBN: {book.isbn}
                          </span>
                        )}
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          book.availableCopies > 0 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {book.availableCopies > 0 ? '✓' : '✕'} {book.availableCopies} / {book.totalCopies} Available
                        </span>
                      </div>
                      {book.description && (
                        <p className="text-gray-700 mt-2 leading-relaxed">{book.description}</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(book)}
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:from-yellow-500 hover:to-orange-600 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    ✎ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book.id)}
                    className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-4 py-2 rounded-lg font-medium hover:from-red-600 hover:to-pink-700 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Books
