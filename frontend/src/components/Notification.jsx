import React from 'react'

const Notification = ({ message, type, onClose }) => {
  if (!message) return null

  const styles = {
    container: {
      borderRadius: '12px',
      padding: '14px 18px',
      marginBottom: '16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: type === 'success' ? '#172f1f' : '#2f1a1d',
      border: `1px solid ${type === 'success' ? '#4caf50' : '#ff6b6b'}`,
      color: '#f7f7f7',
      boxShadow: '0 8px 20px rgba(0, 0, 0, 0.14)',
    },
    text: {
      margin: 0,
      lineHeight: 1.4,
      fontSize: '0.95rem',
      maxWidth: 'calc(100% - 36px)',
    },
    close: {
      background: 'transparent',
      border: 'none',
      color: '#f7f7f7',
      cursor: 'pointer',
      fontSize: '1.2rem',
      lineHeight: 1,
    },
  }

  return (
    <div style={styles.container}>
      <p style={styles.text}>{message}</p>
      {onClose && (
        <button type="button" onClick={onClose} style={styles.close}>
          ×
        </button>
      )}
    </div>
  )
}

export default Notification
