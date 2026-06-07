import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Settings = () => {
  const [showConfirm, setShowConfirm] = useState(false)
  const styles = {
    page: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'transparent',
      padding: '24px',
    },
    card: {
      width: '100%',
      maxWidth: '520px',
      background: 'rgba(15, 23, 42, 0.14))',
      // borderRadius: '28px',
      // boxShadow: '0 24px 60px rgba(15, 23, 42, 0.14)',
      padding: '32px',
      color: '#8d8d8e',
    },
    title: {
      margin: '0 0 10px',
      fontSize: '2rem',
      fontWeight: 800,
      letterSpacing: '-0.03em',
    },
    subtitle: {
      margin: '0 0 28px',
      color: '#475569',
      lineHeight: 1.75,
    },
    featureList: {
      listStyle: 'none',
      padding: 0,
      margin: '0 0 24px',
      display: 'grid',
      gap: '14px',
    },
    featureItem: {
      background: 'rgba(59, 130, 246, 0.08)',
      borderRadius: '18px',
      padding: '18px 20px',
      border: '1px solid rgba(59, 130, 246, 0.16)',
      color: '#d2d5d8',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    logoutButton: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      padding: '16px 20px',
      borderRadius: '14px',
      background: 'transparent',
      border: 'none',
      color: '#fff',
      fontSize: '1rem',
      fontWeight: 700,
      textDecoration: 'none',
      textAlign: 'center',
      transition: 'background 0.2s ease, transform 0.2s ease',
    },
    backlink: {
      display: 'block',
      marginTop: '18px',
      color: '#2563eb',
      textDecoration: 'none',
      fontWeight: 700,
    },
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    },
    modalContent: {
      background: 'rgba(15, 23, 42, 0.95)',
      border: '1px solid rgba(148, 163, 184, 0.3)',
      borderRadius: '16px',
      padding: '32px',
      maxWidth: '400px',
      textAlign: 'center',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    },
    modalTitle: {
      fontSize: '1.5rem',
      fontWeight: 700,
      color: '#f8fafc',
      margin: '0 0 16px',
    },
    modalText: {
      fontSize: '1rem',
      color: '#cbd5e1',
      margin: '0 0 28px',
      lineHeight: 1.6,
    },
    modalButtons: {
      display: 'flex',
      gap: '12px',
      justifyContent: 'center',
    },
    confirmBtn: {
      padding: '10px 24px',
      borderRadius: '8px',
      border: 'none',
      background: '#ef4444',
      color: '#fff',
      fontWeight: 700,
      cursor: 'pointer',
      fontSize: '0.95rem',
      transition: 'all 0.2s ease',
    },
    cancelBtn: {
      padding: '10px 24px',
      borderRadius: '8px',
      border: '1px solid rgba(148, 163, 184, 0.3)',
      background: 'transparent',
      color: '#bfdbfe',
      fontWeight: 700,
      cursor: 'pointer',
      fontSize: '0.95rem',
      transition: 'all 0.2s ease',
    },
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Account Settings</h1>
        <p style={styles.subtitle}>
          Review your account features and log out when you're ready.
          These settings help you access saved content, secure your account, and manage your learning experience.
        </p>

        <ul style={styles.featureList}>
          <li style={styles.featureItem}>Saved notebooks and progress tracking</li>
          <li style={styles.featureItem}>Personalized course recommendations</li>
          <li style={styles.featureItem}>Secure login and verification settings</li>
          <li style={styles.featureItem}>Profile customization and notifications</li>
        </ul>

        <button 
          onClick={() => setShowConfirm(true)}
          style={styles.logoutButton}
        >
          Logout
        </button>
        <Link to="/Notebook" style={styles.backlink}>
          Home
        </Link>
      </div>

      {showConfirm && (
        <div style={styles.modalOverlay} onClick={() => setShowConfirm(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h2 style={styles.modalTitle}>Are you sure?</h2>
            <p style={styles.modalText}>
              You will be logged out of your account. Make sure to save any unsaved work.
            </p>
            <div style={styles.modalButtons}>
              <button 
                style={styles.confirmBtn}
                onClick={() => window.location.href = '/logout'}
              >
                Yes, Logout
              </button>
              <button 
                style={styles.cancelBtn}
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Settings
