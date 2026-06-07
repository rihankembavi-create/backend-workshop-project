import React from 'react'
import { Link } from 'react-router-dom'

const Logout = () => {
  return (
    <div className="page-center">
      <div className="card">
        <h2>Logged out</h2>
        <p>You have been successfully logged out.</p>
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <Link to="/">Login</Link>
        </div>
      </div>
    </div>
  )
}

export default Logout
