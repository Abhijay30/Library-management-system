import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const bookService = {
  getAll: () => api.get('/books'),
  getById: (id) => api.get(`/books/${id}`),
  create: (book) => api.post('/books', book),
  update: (id, book) => api.put(`/books/${id}`, book),
  delete: (id) => api.delete(`/books/${id}`),
  search: (title) => api.get(`/books/search?title=${title}`),
}

export const memberService = {
  getAll: () => api.get('/members'),
  getById: (id) => api.get(`/members/${id}`),
  create: (member) => api.post('/members', member),
  update: (id, member) => api.put(`/members/${id}`, member),
  delete: (id) => api.delete(`/members/${id}`),
}

export const borrowingService = {
  borrow: (bookId, memberId) => api.post('/borrowings/borrow', { bookId, memberId }),
  return: (borrowingId) => api.put(`/borrowings/${borrowingId}/return`),
  getByBook: (bookId) => api.get(`/borrowings/book/${bookId}`),
  getActive: () => api.get('/borrowings/active'),
}

export const uploadService = {
  uploadBookCover: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/upload/book-cover', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
  uploadProfilePicture: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/upload/profile-picture', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
}

export default api
