import React, { useState } from 'react'
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [verificationMethod, setVerificationMethod] = useState('email');
  const [verificationCode, setVerificationCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const navigate = useNavigate();

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'transparent',
      backgroundSize: '400% 400%',
      animation: 'gradientBG 15s ease infinite',
    },
    contentWrapper: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '40px 20px',
    },
    loginCard: {
      background: 'rgba(15, 23, 42, 0.12)',
      color: '#d9dbe0',
      boxShadow: '0 30px 60px rgba(15, 23, 42, 0.12)',
      border: '1px solid rgba(148, 163, 184, 0.2)',
    },
  }

  const login = async () => {
    setLoading(true);

    try {
      await axios.post("http://localhost:3000/login", {
        email,
        password,
        verificationMethod,
        phone,
        verificationCode,
      });
      
      setLoginSuccess(true);
      
      setTimeout(() => {
        setLoading(false);
        navigate("/Notebook");
      }, 3000);
    } catch (error) {
      console.error('Login request failed:', error);
      setLoading(false);
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.contentWrapper}>
        <div className="card" style={styles.loginCard}>
          {loginSuccess ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 20px',
            }}>
              <h2 style={{ color: '#10b981', marginBottom: '16px', fontSize: '1.5rem' }}>
                ✓ Login Successfully!
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '1rem', marginBottom: '20px' }}>
                Redirecting to your dashboard...
              </p>
              <div style={{
                fontSize: '2rem',
                color: '#60a5fa',
              }}>
                ⏳
              </div>
            </div>
          ) : (
            <>
              <h2>Login Account</h2>
              <input 
                type="email" 
                placeholder='Enter your mail'
                onChange={(e)=> setEmail(e.target.value)}
              />
              <input 
                type="password" 
                placeholder='Enter your password'
                onChange={(e)=> setPassword(e.target.value)}
              />
              <button onClick={login} disabled={loading}>
                {loading ? 'Loading...' : 'Login'}
              </button>
              <p>
                Don't have an Account?{" "}
                <Link to="/signin">Signin</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login