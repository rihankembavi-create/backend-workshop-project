import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className="page-center">
      <div className="card" style={{ width: '50%', minWidth: '420px', border: 'none' }}>
        <h2>About Binary Brains</h2>
        <p>
          Binary Brains is a learning platform and notebook app designed for aspiring web
          designers and developers. We combine course content, project-based lessons, and
          instructor-led guidance so you can build modern websites with confidence.
                    Binary Brains is a learning platform and notebook app designed for aspiring web
          designers and developers. We combine course content, project-based lessons, and
          instructor-led guidance so you can build modern websites with confidence.

          Binary Brains is a learning platform and notebook app designed for aspiring web
          designers and developers. We combine course content, project-based lessons, and
          instructor-led guidance so you can build modern websites with confidence.

        </p>
        <p>
          Our courses cover everything from responsive UI design and UX workflows to React
          frontend development, toolchains, and full-stack deployment. Each path is structured
          around real-world projects and practical exercises.
        </p>
        <p>
          Our teacher-led classes are delivered in a classroom-style learning environment with
          live sessions, interactive feedback, and one-on-one support. Instructors review your
          work, answer questions, and help you improve your design, code quality, and deployment skills.
        </p>
        <p>
          Students can expect clear course outlines, pricing transparency, and a supportive
          learning community that keeps you motivated through every stage of the course.
        </p>
        <p>
          Use the button below to return to your home dashboard and continue exploring courses,
          notes, and your learning progress.
        </p>
        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <Link to="/Notebook" style={{
            display: 'inline-block',
            padding: '12px 22px',
            borderRadius: '12px',
            background: '#2563eb',
            color: '#fff',
            textDecoration: 'none',
            fontWeight: 700,
          }}>
            Back
          </Link>
        </div>
      </div>
    </div>
  )
}

export default About
