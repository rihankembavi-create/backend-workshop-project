import React, { useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
import Notification from '../components/Notification';

const Signin = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone] = useState("")
  const [verificationMethod, setVerificationMethod] = useState('email')
  const [verificationCode, setVerificationCode] = useState("")
  const [notification, setNotification] = useState({ message: '', type: '' })

  const create = async () => {
    try {
      const response = await axios.post("http://localhost:3000/signin", {
        name,
        email,
        password,
        verificationMethod,
        phone,
        verificationCode,
      });
      console.log(response);
      setNotification({
        message: 'Account created successfully. You may now login.',
        type: 'success'
      });
    } catch (error) {
      setNotification({
        message: 'Registration failed. Please verify your details and try again.',
        type: 'error'
      });
    }
  }
  
  return (
    <div className="page-center">
      <div className="card">
        {notification.message && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification({ message: '', type: '' })}
          />
        )}
        <h2>Create Account</h2>
        <input 
          type="text" 
          placeholder='Enter your name' 
          onChange={(e)=>{setName(e.target.value)}} 
        />
        <input 
          type="email" 
          placeholder='Enter your email' 
          onChange={(e)=>{setEmail(e.target.value)}} 
        />
        <input 
          type='password' 
          placeholder='Enter your password' 
          onChange={(e)=>{setPassword(e.target.value)}}  
        />
        <button onClick={create}>Create Account</button>
        <p>
          Already have an account{" "}
          <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Signin
