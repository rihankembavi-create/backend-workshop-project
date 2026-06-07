import React from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { courses } from '../data/coursesData'

const CourseDetail = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const course = courses.find(item => item.id === Number(id))

  if (!course) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h2>Course not found</h2>
          <p>That course does not exist or has been removed.</p>
          <button onClick={() => navigate('/courses')} style={styles.button}>Back to Courses</button>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>        
        <div style={styles.headerRow}>
          <div>
            <p style={styles.categoryLabel}>{course.category.toUpperCase()}</p>
            <h1 style={styles.title}>{course.title}</h1>
            <p style={styles.instructor}>Instructor: {course.instructor}</p>
          </div>
          <div>
            <button onClick={() => navigate('/courses')} style={styles.backButton}>← Back to Courses</button>
          </div>
        </div>

        <p style={styles.description}>{course.description}</p>

        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <span style={styles.statLabel}>Level</span>
            <strong style={styles.statValue}>{course.level}</strong>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statLabel}>Lessons</span>
            <strong style={styles.statValue}>{course.lessons}</strong>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statLabel}>Course ID</span>
            <strong style={styles.statValue}>{course.id}</strong>
          </div>
        </div>

        <div style={styles.actionRow}>
          <Link to="/courses" style={styles.outlineButton}>Browse Courses</Link>
          <button style={styles.enrollButton}>Enroll Now</button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    padding: '40px 24px',
    background: 'transparent',
    color: '#eef2ff',
    fontFamily: 'Inter, system-ui, sans-serif',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    maxWidth: '900px',
    width: '100%',
    padding: '36px',
    borderRadius: '28px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    boxShadow: '0 28px 80px rgba(0,0,0,0.3)',
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '24px',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    marginBottom: '28px',
  },
  categoryLabel: {
    margin: 0,
    color: '#81d96e',
    fontSize: '0.95rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    marginBottom: '12px',
    fontWeight: 700,
  },
  title: {
    margin: 0,
    fontSize: '2.8rem',
    lineHeight: 1.05,
    color: '#f9fbff',
  },
  instructor: {
    margin: '14px 0 0',
    color: '#a8b4d7',
    fontSize: '1rem',
  },
  backButton: {
    border: '1px solid rgba(255,255,255,0.14)',
    background: 'transparent',
    color: '#fff',
    padding: '12px 20px',
    borderRadius: '999px',
    cursor: 'pointer',
    fontWeight: 700,
  },
  description: {
    margin: '0 0 28px',
    lineHeight: 1.75,
    color: '#d3d8ed',
    fontSize: '1.05rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '18px',
    marginBottom: '28px',
  },
  statCard: {
    padding: '20px',
    borderRadius: '24px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  statLabel: {
    display: 'block',
    marginBottom: '10px',
    color: '#9bb0db',
    textTransform: 'uppercase',
    fontSize: '0.82rem',
    letterSpacing: '0.15em',
  },
  statValue: {
    fontSize: '1.65rem',
    fontWeight: 800,
    color: '#fff',
  },
  actionRow: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  outlineButton: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '14px 26px',
    borderRadius: '999px',
    border: '1px solid rgba(255,255,255,0.16)',
    color: '#fff',
    background: 'transparent',
    textDecoration: 'none',
    fontWeight: 700,
  },
  enrollButton: {
    border: 'none',
    borderRadius: '999px',
    background: 'linear-gradient(135deg, #6c63ff, #00c8ff)',
    color: '#fff',
    padding: '14px 26px',
    cursor: 'pointer',
    fontWeight: 700,
  },
}

export default CourseDetail
