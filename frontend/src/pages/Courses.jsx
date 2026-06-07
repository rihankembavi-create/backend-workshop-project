import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { courses } from '../data/coursesData'

const Courses = () => {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'All Courses' },
    { id: 'design', label: 'Design' },
    { id: 'development', label: 'Development' },
    { id: 'tools', label: 'Tools & Workflow' },
  ]

  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory)

  const styles = {
    container: {
      minHeight: '100vh',
      padding: '40px 24px',
      background: 'transparent',
      color: '#eef2ff',
      fontFamily: 'Inter, system-ui, sans-serif',
    },
    header: {
      maxWidth: '1400px',
      margin: '0 auto 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px',
    },
    headerText: {
      flex: 1,
      minWidth: '260px',
    },
    title: {
      margin: 0,
      fontSize: '2.8rem',
      letterSpacing: '-0.04em',
      color: '#f9fbff',
    },
    subtitle: {
      margin: '10px 0 0',
      color: '#a8b4d7',
      fontSize: '1.05rem',
      lineHeight: 1.6,
    },
    backButton: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '12px 24px',
      borderRadius: '999px',
      background: 'rgba(255,255,255,0.08)',
      border: '1px solid rgba(255,255,255,0.15)',
      color: '#fff',
      textDecoration: 'none',
      fontWeight: 700,
      cursor: 'pointer',
    },
    filterSection: {
      maxWidth: '1400px',
      margin: '0 auto 32px',
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap',
    },
    filterButton: {
      padding: '10px 18px',
      borderRadius: '999px',
      border: 'none',
      background: 'rgba(255,255,255,0.08)',
      color: '#d9e3ff',
      cursor: 'pointer',
      fontWeight: 700,
      letterSpacing: '0.01em',
      transition: 'all 0.2s ease',
    },
    filterButtonActive: {
      background: 'linear-gradient(135deg, #6c63ff, #00c8ff)',
      color: '#fff',
      boxShadow: '0 12px 30px rgba(108,99,255,0.3)',
    },
    courseGridContainer: {
      maxWidth: '1400px',
      margin: '0 auto',
    },
    courseGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
      gap: '22px',
    },
    courseCard: {
      borderRadius: '20px',
      padding: '24px',
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.08)',
      boxShadow: '0 16px 40px rgba(0,0,0,0.2)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
    },
    courseCardHover: {
      transform: 'translateY(-8px)',
      boxShadow: '0 24px 60px rgba(108,99,255,0.2)',
      borderColor: 'rgba(255,255,255,0.15)',
    },
    courseLabel: {
      fontSize: '0.78rem',
      textTransform: 'uppercase',
      color: '#80a8ff',
      letterSpacing: '0.22em',
      marginBottom: '12px',
      fontWeight: 700,
    },
    courseTitle: {
      margin: 0,
      fontSize: '1.35rem',
      lineHeight: 1.3,
      color: '#f8fbff',
      marginBottom: '12px',
    },
    courseInstructor: {
      color: '#b5c0eb',
      fontSize: '0.92rem',
      marginBottom: '16px',
    },
    courseMeta: {
      display: 'flex',
      gap: '18px',
      margin: '16px 0',
      fontSize: '0.92rem',
      color: '#c8d3f4',
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    enrollButton: {
      border: 'none',
      borderRadius: '999px',
      padding: '12px 20px',
      background: 'linear-gradient(135deg, #6c63ff, #00c8ff)',
      color: '#fff',
      fontWeight: 700,
      cursor: 'pointer',
      marginTop: '16px',
      transition: 'all 0.2s ease',
    },
    levelBadge: {
      display: 'inline-block',
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '0.8rem',
      fontWeight: 700,
      letterSpacing: '0.01em',
    },
    beginnerBadge: {
      background: 'rgba(76, 175, 80, 0.15)',
      color: '#81d96e',
    },
    intermediateBadge: {
      background: 'rgba(255, 152, 0, 0.15)',
      color: '#ffb74d',
    },
    advancedBadge: {
      background: 'rgba(244, 67, 54, 0.15)',
      color: '#ff7043',
    },
  }

  const getLevelBadgeStyle = (level) => {
    const baseStyle = styles.levelBadge
    if (level === 'Beginner') return { ...baseStyle, ...styles.beginnerBadge }
    if (level === 'Intermediate') return { ...baseStyle, ...styles.intermediateBadge }
    return { ...baseStyle, ...styles.advancedBadge }
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerText}>
          <h1 style={styles.title}>Explore Our Courses</h1>
          <p style={styles.subtitle}>
            Discover {courses.length}+ carefully curated courses in web design, development, and modern tools.
          </p>
        </div>
        <button onClick={() => navigate('/Notebook')} style={styles.backButton}>
          ← Back to Home
        </button>
      </div>

      <div style={styles.filterSection}>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            style={{
              ...styles.filterButton,
              ...(selectedCategory === cat.id ? styles.filterButtonActive : {})
            }}
            onMouseOver={(e) => {
              if (selectedCategory !== cat.id) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.14)'
              }
            }}
            onMouseOut={(e) => {
              if (selectedCategory !== cat.id) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
              }
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div style={styles.courseGridContainer}>
        <div style={styles.courseGrid}>
          {filteredCourses.map(course => (
            <div
              key={course.id}
              style={styles.courseCard}
              onClick={() => navigate(`/courses/${course.id}`)}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)'
                e.currentTarget.style.boxShadow = '0 24px 60px rgba(108,99,255,0.2)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.2)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
              }}
            >
              <div>
                <p style={styles.courseLabel}>{course.category.charAt(0).toUpperCase() + course.category.slice(1)}</p>
                <h3 style={styles.courseTitle}>{course.title}</h3>
                <p style={styles.courseInstructor}>by {course.instructor}</p>
              </div>

              <div>
                <div style={styles.courseMeta}>
                  <span style={styles.metaItem}>📚 {course.lessons} lessons</span>
                  <span style={getLevelBadgeStyle(course.level)}>{course.level}</span>
                </div>
                <button style={styles.enrollButton}>Enroll Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Courses
