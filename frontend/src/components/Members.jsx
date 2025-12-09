import React, { useState, useEffect } from 'react'
import { memberService, uploadService } from '../services/api'

function Members() {
  const [members, setMembers] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingMember, setEditingMember] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    membershipDate: '',
    active: true,
    profilePicture: ''
  })

  useEffect(() => {
    loadMembers()
  }, [])

  const loadMembers = async () => {
    try {
      const response = await memberService.getAll()
      setMembers(response.data)
    } catch (error) {
      console.error('Error loading members:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingMember) {
        await memberService.update(editingMember.id, formData)
      } else {
        await memberService.create(formData)
      }
      loadMembers()
      resetForm()
    } catch (error) {
      console.error('Error saving member:', error)
    }
  }

  const handleEdit = (member) => {
    setEditingMember(member)
    setFormData(member)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await memberService.delete(id)
        loadMembers()
      } catch (error) {
        console.error('Error deleting member:', error)
        if (error.response && error.response.data) {
          alert(error.response.data)
        } else {
          alert('Failed to delete member. They may have borrowing records.')
        }
      }
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB')
      return
    }

    setUploading(true)
    try {
      const response = await uploadService.uploadProfilePicture(file)
      setFormData({...formData, profilePicture: response.data.imageUrl})
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('Failed to upload image. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      membershipDate: '',
      active: true,
      profilePicture: ''
    })
    setEditingMember(null)
    setShowForm(false)
  }

  return (
    <div className="animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Library Members</h2>
          <p className="text-gray-600">Manage your library membership</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className={`px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-200 transform hover:scale-105 ${
            showForm 
              ? 'bg-gray-500 hover:bg-gray-600 text-white' 
              : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white'
          }`}
        >
          {showForm ? '✕ Cancel' : '+ Add New Member'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-8 rounded-2xl shadow-2xl mb-8 border border-gray-100 animate-slideDown">
          <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">
              {editingMember ? '✎' : '+'}
            </span>
            {editingMember ? 'Edit Member' : 'Add New Member'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-5">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Profile Picture</label>
              <div className="flex gap-3">
                <div className="flex-1">
                  <input
                    type="url"
                    placeholder="Or paste image URL"
                    value={formData.profilePicture}
                    onChange={(e) => setFormData({...formData, profilePicture: e.target.value})}
                    className="w-full border-2 border-gray-200 p-3 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
                  />
                </div>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="profile-upload"
                    disabled={uploading}
                  />
                  <label
                    htmlFor="profile-upload"
                    className={`cursor-pointer bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-700 transition-all shadow-md inline-flex items-center gap-2 ${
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
                        📁 Upload Photo
                      </>
                    )}
                  </label>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-1">Upload from your computer or paste an image URL (Max 5MB, JPG/PNG/GIF)</p>
            </div>
            {formData.profilePicture && (
              <div className="col-span-2 bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <img 
                      src={formData.profilePicture} 
                      alt="Profile preview" 
                      className="h-32 w-32 rounded-full shadow-lg object-cover border-4 border-white"
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.nextSibling.style.display = 'flex'
                      }}
                    />
                    <div className="h-32 w-32 rounded-full shadow-lg bg-gradient-to-br from-red-400 to-red-600 items-center justify-center text-white font-semibold text-center p-4" style={{display: 'none'}}>
                      ⚠️ Failed to load
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-700 mb-2">✓ Profile Picture Preview</p>
                    <p className="text-xs text-gray-600 mb-3">This is how the profile picture will appear</p>
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, profilePicture: ''})}
                      className="text-sm text-red-600 hover:text-red-700 font-medium"
                    >
                      🗑 Remove Picture
                    </button>
                  </div>
                </div>
              </div>
            )}
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="border-2 border-gray-200 p-3 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="border-2 border-gray-200 p-3 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
              required
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="border-2 border-gray-200 p-3 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
            />
            <input
              type="date"
              placeholder="Membership Date"
              value={formData.membershipDate}
              onChange={(e) => setFormData({...formData, membershipDate: e.target.value})}
              className="border-2 border-gray-200 p-3 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
            />
            <div className="flex items-center bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
              <input
                type="checkbox"
                checked={formData.active}
                onChange={(e) => setFormData({...formData, active: e.target.checked})}
                className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
              />
              <label className="ml-3 font-medium text-gray-700">Active Member</label>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                {editingMember ? '✓ Update Member' : '+ Create Member'}
              </button>
              <button type="button" onClick={resetForm} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-6">
        {members.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl shadow-lg text-center">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Members Yet</h3>
            <p className="text-gray-600">Start by adding your first library member!</p>
          </div>
        ) : (
          members.map((member, index) => (
            <div 
              key={member.id} 
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 transform hover:-translate-y-1 animate-fadeIn"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-16 h-16 rounded-full shadow-lg overflow-hidden flex-shrink-0 border-2 border-white">
                    {member.profilePicture ? (
                      <img 
                        src={member.profilePicture} 
                        alt={member.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none'
                          e.target.nextSibling.style.display = 'flex'
                        }}
                      />
                    ) : null}
                    <div className={`w-full h-full flex items-center justify-center text-2xl font-bold ${
                      member.active 
                        ? 'bg-gradient-to-br from-purple-500 to-pink-600 text-white' 
                        : 'bg-gradient-to-br from-gray-400 to-gray-600 text-white'
                    } ${member.profilePicture ? 'hidden' : ''}`}>
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-1">{member.name}</h3>
                    <p className="text-gray-600 font-medium mb-3">✉ {member.email}</p>
                    <div className="flex flex-wrap gap-3">
                      {member.phone && (
                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                          📞 {member.phone}
                        </span>
                      )}
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        member.active 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {member.active ? '✓ Active' : '✕ Inactive'}
                      </span>
                      {member.membershipDate && (
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                          📅 Member since {new Date(member.membershipDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(member)}
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:from-yellow-500 hover:to-orange-600 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    ✎ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(member.id)}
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

export default Members
