import React from 'react'
import Login from './pages/Login';
import Signin from './pages/Signin';
import About from './pages/About';
import Contact from './pages/Contact';
import Logout from './pages/Logout';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Notebook from './pages/Notebook';
const App = () => {
  return (
    <div>
      <style>{`
  html, body {
    margin: 0;
    padding: 0;
    overflow-x: hidden;
    box-sizing: border-box;
  }

  *, *::before, *::after {
    box-sizing: inherit;
  }

  body {
    font-family: 'Segoe UI', sans-serif;
    background: linear-gradient(-45deg, #0f0f0f, #1a1a2e, #16213e, #0f0f0f);
    background-size: 400% 400%;
    animation: gradientBG 12s ease infinite;
    color: white;
  }

  @keyframes gradientBG {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .page-center {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .card {
    background: rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(18px);
    padding: 40px;
    border-radius: 20px;
    box-shadow: 0 0 30px rgba(0,0,0,0.7);
    width: 340px;
    animation: fadeIn 0.8s ease-in-out;
    transition: 0.3s ease;
  }

  .card:hover {
    transform: translateY(-6px);
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
  }

  h1, h2 {
    text-align: center;
    margin-bottom: 20px;
    color: #ffffff;
  }

  input {
    width: 100%;
    padding: 12px;
    margin: 10px 0;
    border: none;
    outline: none;
    border-radius: 10px;
    background: rgba(255,255,255,0.08);
    color: white;
    transition: 0.3s;
  }

  input:focus {
    background: rgba(255,255,255,0.15);
    box-shadow: 0 0 12px #6c63ff;
  }

  button {
    width: 100%;
    padding: 12px;
    margin-top: 10px;
    border: none;
    border-radius: 10px;
    background: linear-gradient(135deg, #6c63ff, #00c6ff);
    color: white;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
  }

  button:hover {
    transform: scale(1.05);
    box-shadow: 0 0 18px rgba(108,99,255,0.6);
  }
  p {
    text-align: center;
    margin-top: 15px;
  }
  a {
    color: #00c6ff;
    text-decoration: none;
    font-weight: bold;
  }
  a:hover {
    text-shadow: 0 0 10px #00c6ff;
  }
`}

</style>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/signin' element={<Signin />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/courses' element={<Courses />} />
          <Route path='/courses/:id' element={<CourseDetail />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/settings' element={<Settings />} />
          <Route path='/logout' element={<Logout />} />
          <Route path='/Notebook' element={<Notebook />} />
        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App