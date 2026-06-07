import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Profile = () => {
  const [photo, setPhoto] = useState(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [bio, setBio] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    const storedProfile = localStorage.getItem('userProfile')
    if (storedProfile) {
      const parsedProfile = JSON.parse(storedProfile)
      setName(parsedProfile.name || '')
      setEmail(parsedProfile.email || '')
      setBio(parsedProfile.bio || '')
      setPhoto(parsedProfile.photo || null)
    }
  }, [])

  const saveProfileData = () => {
    const profile = { name, email, bio, photo }
    localStorage.setItem('userProfile', JSON.stringify(profile))
  }

  const handleSaveProfile = () => {
    setIsSaving(true)
    setStatusMessage('Saving profile...')

    setTimeout(() => {
      saveProfileData()
      setIsSaving(false)
      setStatusMessage('Profile saved successfully')

      setTimeout(() => {
        setStatusMessage('')
      }, 3000)
    }, 2000)
  }

  const handlePhotoChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => setPhoto(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleRemovePhoto = () => {
    setPhoto(null)
  }

  return (
    <div style={{
      minHeight: '100vh',
      padding: '40px 24px',
      background: 'transparent',
      color: '#eef2ff',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      <div style={{ maxWidth: '920px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '2.6rem', letterSpacing: '-0.04em' }}>Your Profile</h1>
            <p style={{ color: '#a8b4d7', marginTop: '12px', maxWidth: '640px' }}>
              Manage your user details, add a profile photo, and keep your Binary Brains identity up to date.
            </p>
          </div>
          <Link to="/Notebook" style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px 24px',
            borderRadius: '999px',
            textDecoration: 'none',
            background: 'rgba(255,255,255,0.08)',
            // border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff',
            fontWeight: 700
          }}>
            Back
          </Link>
        </div>

        <div style={{
          marginTop: '32px',
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: '28px'
        }}>
          <div style={{
            borderRadius: '28px',
            padding: '28px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 24px 80px rgba(0,0,0,0.25)'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
              <div style={{
                width: '160px',
                height: '160px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.12)',
                background: '#0d1b33',
                display: 'grid',
                placeItems: 'center'
              }}>
                {photo ? (
                  <img src={photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span style={{ color: '#8fa7d0', fontSize: '1rem' }}>Add Photo</span>
                )}
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <label style={{
                  cursor: 'pointer',
                  color: '#fff',
                  background: 'linear-gradient(135deg, #6c63ff, #00c8ff)',
                  padding: '12px 22px',
                  borderRadius: '999px',
                  fontWeight: 700,
                  letterSpacing: '0.01em'
                }}>
                  Upload Photo
                  <input type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
                </label>
                {photo && (
                  <button onClick={handleRemovePhoto} style={{
                    border: 'none',
                    borderRadius: '999px',
                    padding: '12px 22px',
                    background: 'rgba(255,255,255,0.1)',
                    color: '#fff',
                    cursor: 'pointer',
                    fontWeight: 700,
                    letterSpacing: '0.01em'
                  }}>
                    Remove Photo
                  </button>
                )}
              </div>
            </div>

            <div style={{ marginTop: '32px' }}>
              <h2 style={{ color: '#eef2ff', marginBottom: '12px' }}>Welcome to your profile</h2>
              <p style={{ color: '#a8b4d7', lineHeight: 1.8 }}>
                Keep your contact details and biography fresh so recruiters and collaborators know exactly who you are.
              </p>
            </div>
          </div>

          <div style={{
            borderRadius: '28px',
            padding: '30px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 24px 80px rgba(0,0,0,0.25)'
          }}>
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ margin: 0, color: '#f7f9ff' }}>Profile Information</h3>
              <p style={{ color: '#a8b4d7', marginTop: '10px' }}>Add your name, email, and a short bio that describes your web design focus.</p>
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: '#e3e9ff' }}>
                Full Name
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" style={{
                  borderRadius: '16px',
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#fff',
                  padding: '12px 14px',
                  outline: 'none'
                }} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: '#e3e9ff' }}>
                Email Address
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" style={{
                  borderRadius: '16px',
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#fff',
                  padding: '12px 14px',
                  outline: 'none'
                }} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: '#e3e9ff' }}>
                Bio
                <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Short bio about your web design or development experience" rows={5} style={{
                  borderRadius: '16px',
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#fff',
                  padding: '12px 14px',
                  outline: 'none',
                  resize: 'vertical'
                }} />
              </label>
              <button onClick={handleSaveProfile} disabled={isSaving} style={{
                border: 'none',
                borderRadius: '999px',
                padding: '14px 24px',
                color: '#fff',
                background: isSaving ? 'rgba(108, 99, 255, 0.65)' : 'linear-gradient(135deg, #6c63ff, #00c8ff)',
                cursor: isSaving ? 'default' : 'pointer',
                fontWeight: 700,
                marginTop: '10px',
                opacity: isSaving ? 0.85 : 1,
              }}>
                {isSaving ? 'Saving...' : 'Save Profile'}
              </button>
              {statusMessage && (
                <p style={{
                  marginTop: '12px',
                  color: isSaving ? '#94a3b8' : '#a5f3fc',
                  fontSize: '0.95rem',
                }}>
                  {statusMessage}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
