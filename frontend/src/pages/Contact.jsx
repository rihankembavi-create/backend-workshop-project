import React from 'react'
import { Link } from 'react-router-dom'

const Contact = () => {
  const contacts = [
    {
      name: 'Ayesha Khan',
      role: 'Product Designer',
      email: 'ayesha@binarybrains.io',
      phone: '+1 (555) 123-4567',
    },
    {
      name: 'Rahul Verma',
      role: 'Frontend Engineer',
      email: 'rahul@binarybrains.io',
      phone: '+1 (555) 987-6543',
    },
    {
      name: 'Mina Patel',
      role: 'Community Lead',
      email: 'mina@binarybrains.io',
      phone: '+1 (555) 765-4321',
    },
  ]

  return (
    <div className="page-center">
      <div className="card" style={{ width: '50%', minWidth: '540px' }}>
        <h2>Contact List</h2>
        <p>
          Reach out to our core team members for product support, design feedback, or community help.
        </p>
        <p style={{ color: '#cbd5e1', marginTop: '10px' }}>
          Need help? Our AI assistant will pick the best contact for your request and guide you to the right team.
        </p>
        <div style={{ display: 'grid', gap: '18px', marginTop: '24px' }}>
          {contacts.map((contact) => (
            <div
              key={contact.email}
              style={{
                padding: '18px',
                borderRadius: '18px',
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
              }}
            >
              <h3 style={{ margin: '0 0 10px', color: '#e2e8f0', textAlign: 'center' }}>{contact.name}</h3>
              <p style={{ margin: '0 0 6px', color: '#cbd5e1' }}>{contact.role}</p>
              <p style={{ margin: '0 0 4px', color: '#a5b4fc' }}>Email: {contact.email}</p>
              <p style={{ margin: 0, color: '#a5b4fc' }}>Phone: {contact.phone}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <a href="/Notebook" style={{
            color: '#60a5fa',
            fontWeight: 700,
            textDecoration: 'none',
          }}>
            Home
          </a>
        </div>
      </div>
    </div>
  )
}

export default Contact
