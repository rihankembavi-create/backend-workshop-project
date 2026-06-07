import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Notebook = () => {
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [purchaseIntent, setPurchaseIntent] = useState(false);
  const [badgeHovered, setBadgeHovered] = useState(false);
  const [heroCardHovered, setHeroCardHovered] = useState(false);
  const [statCard1Hovered, setStatCard1Hovered] = useState(false);
  const [statCard2Hovered, setStatCard2Hovered] = useState(false);
  const [socialHovered, setSocialHovered] = useState({});

  const getnotes = async () => {
    try {
      const response = await axios.get("http://localhost:3000/allNotes");
      setNotes(response.data.allNotebooks || []);
    } catch (error) {
      setNotes([]);
    }
  }

  useEffect(() => {
    getnotes();
  }, [])

  const handleShowCourseDetails = (course) => {
    setSelectedCourse(course)
    setPurchaseIntent(false)
  }

  const handleBuyCourse = (course) => {
    setSelectedCourse(course)
    setPurchaseIntent(true)
  }

  const handleConfirmPurchase = () => {
    if (!selectedCourse) return
    window.alert(`You have chosen to buy ${selectedCourse.title} for ${selectedCourse.price} using ${selectedCourse.paymentType}.`)
    setSelectedCourse(null)
    setPurchaseIntent(false)
  }

  const handleCloseCoursePanel = () => {
    setSelectedCourse(null)
    setPurchaseIntent(false)
  }

  const styles = {
    container: {
      minHeight: '100vh',
      padding: '28px 32px',
      fontFamily: 'Inter, system-ui, sans-serif',
      color: '#eef2ff',
      background: 'transparent',
      borderRadius: '0',
      overflow: 'hidden',
    },
    overlay: {
      minHeight: '100vh',
      backdropFilter: 'none',
      background: 'transparent',
      display: 'flex',
      flexDirection: 'column',
    },
    navbar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 24px',
      gap: '18px',
      marginBottom: '28px',
      borderRadius: '24px',
      background: 'rgba(15, 23, 42, 0.95)',
      border: '1px solid rgba(148, 163, 184, 0.16)',
      boxShadow: '0 24px 80px rgba(15, 23, 42, 0.25)',
    },
    logo: {
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: '1.8rem',
      fontWeight: '900',
      letterSpacing: '0.03em',
      textTransform: 'uppercase',
      color: '#93c5fd',
      fontStyle: 'normal',
    },
    logoButton: {
      background: 'transparent',
      border: 'none',
      color: '#93c5fd',
      cursor: 'pointer',
      fontSize: '2.2rem',
      padding: '8px 12px',
      borderRadius: '12px',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    navLinks: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: '5px',
      flexWrap: 'nowrap',
    },
    link: {
      color: '#bfdbfe',
      textDecoration: 'none',
      fontWeight: 700,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      padding: '8px 10px',
      borderRadius: '8px',
      transition: 'background 0.2s ease, color 0.2s ease',
      fontSize: '0.88rem',
    },
    linkHover: {
      color: '#ffffff',
    },
    logoutButton: {
      border: '1px solid rgba(59, 130, 246, 0.35)',
      borderRadius: '999px',
      padding: '10px 18px',
      background: 'rgba(59, 130, 246, 0.1)',
      color: '#bfdbfe',
      cursor: 'pointer',
      fontWeight: 700,
      letterSpacing: '0.02em',
      transition: 'transform 0.2s ease, background 0.2s ease',
    },
    hero: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '28px',
      alignItems: 'flex-start',
      padding: '80px 0 40px',
      justifyContent: 'center',
    },
    heroText: {
      maxWidth: '650px',
      textAlign: 'center',
      margin: '0 auto',
    },
    title: {
      color: '#f8fafc',
      // background: 'rgba(59, 130, 246, 0.18)',
      display: 'inline-flex',
      justifyContent: 'center',
      padding: '18px 24px',
      // borderRadius: '28px',
      // boxShadow: '0 28px 85px rgba(59, 130, 246, 0.22)',
      lineHeight: 1.05,
      fontSize: 'clamp(2.8rem, 5vw, 4.4rem)',
      margin: '0 auto',
      maxWidth: '100%',
      whiteSpace: 'nowrap',
      textAlign: 'center',
    },
    subtitle: {
      fontSize: '1.07rem',
      margin: '24px 0 0',
      maxWidth: '600px',
      color: '#cbd5e1',
      lineHeight: 1.8,
    },
    badge: {
      display: 'inline-flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '10px',
      margin: '0 auto 28px',
      padding: '18px 26px',
      borderRadius: '30px',
      background: 'rgba(0,0,0,0.25)',
      border: '1px solid rgba(84, 83, 83, 0.25)',
      color: '#ffffff',
      textShadow: '0 2px 12px rgba(0,0,0,0.25)',
      fontSize: '50px',
      fontWeight: 900,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      transition: 'all 0.25s ease',
    },
    badgeHover: {
      boxShadow: 'none',
      transform: 'translateY(-1px)',
    },
    actionGroup: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px',
      marginTop: '34px',
      justifyContent: 'center',
    },
    primaryButton: {
      border: 'none',
      borderRadius: '999px',
      padding: '16px 30px',
      background: 'linear-gradient(135deg, #2563eb, #60a5fa)',
      color: '#fff',
      fontWeight: 700,
      fontSize: '1rem',
      cursor: 'pointer',
      boxShadow: '0 18px 40px rgba(37, 99, 235, 0.22)',
    },
    secondaryButton: {
      border: '1px solid rgba(37, 99, 235, 0.35)',
      borderRadius: '999px',
      padding: '16px 30px',
      background: 'transparent',
      color: '#bfdbfe',
      fontWeight: 700,
      cursor: 'pointer',
    },
    featureSection: {
      marginTop: '24px',
      padding: '28px 0 10px',
    },
    featureHeading: {
      fontSize: '1.8rem',
      margin: '0 0 18px',
      color: '#f8fafc',
      letterSpacing: '-0.03em',
    },
    featureGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '18px',
    },
    featureCard: {
      borderRadius: '24px',
      padding: '24px',
      background: 'rgba(59, 130, 246, 0.08)',
      border: '1px solid rgba(59, 130, 246, 0.18)',
      color: '#e2e8f0',
      minHeight: '180px',
      boxShadow: '0 18px 40px rgba(59, 130, 246, 0.08)',
    },
    featureCardTitle: {
      margin: 0,
      fontSize: '1.2rem',
      fontWeight: 800,
    },
    featureCardText: {
      margin: '14px 0 0',
      color: '#cbd5e1',
      lineHeight: 1.7,
    },
    courseSection: {
      marginTop: '24px',
      padding: '28px 0 10px',
    },
    courseHeading: {
      fontSize: '1.8rem',
      margin: '0 0 18px',
      color: '#f8fafc',
      letterSpacing: '-0.03em',
    },
    courseGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '18px',
    },
    courseCard: {
      borderRadius: '24px',
      padding: '22px',
      background: 'rgba(30, 41, 59, 0.85)',
      border: '1px solid rgba(148, 163, 184, 0.15)',
      boxShadow: '0 18px 40px rgba(15, 23, 42, 0.25)',
      color: '#e2e8f0',
      minHeight: '220px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      transition: 'all 0.25s ease',
      cursor: 'pointer',
    },
    courseLabel: {
      fontSize: '0.82rem',
      textTransform: 'uppercase',
      color: '#60a5fa',
      letterSpacing: '0.18em',
      marginBottom: '14px',
    },
    courseDetailPanel: {
      gridColumn: '1 / -1',
      borderRadius: '24px',
      background: 'rgba(15, 23, 42, 0.95)',
      border: '1px solid rgba(59, 130, 246, 0.18)',
      padding: '24px',
      boxShadow: '0 24px 80px rgba(15, 23, 42, 0.18)',
    },
    courseDetailHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '14px',
      flexWrap: 'wrap',
      marginBottom: '12px',
    },
    courseDetailTitle: {
      margin: 0,
      fontSize: '1.45rem',
      color: '#f8fafc',
    },
    courseDetailBadge: {
      color: '#bfdbfe',
      background: 'rgba(59, 130, 246, 0.16)',
      padding: '8px 14px',
      borderRadius: '999px',
      fontSize: '0.95rem',
      fontWeight: 700,
    },
    courseDetailMeta: {
      margin: '0 0 14px',
      color: '#94a3b8',
      fontSize: '0.98rem',
    },
    courseDetailText: {
      margin: '0 0 20px',
      color: '#cbd5e1',
      lineHeight: 1.75,
    },
    courseDetailActions: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
    },
    courseInsightSection: {
      marginTop: '32px',
      padding: '28px 0 10px',
      background: 'rgba(15, 23, 42, 0.65)',
      borderRadius: '28px',
      border: '1px solid rgba(148, 163, 184, 0.12)',
      boxShadow: '0 24px 60px rgba(15, 23, 42, 0.18)',
    },
    courseInsightHeading: {
      fontSize: '1.8rem',
      margin: '0 0 18px',
      color: '#f8fafc',
      letterSpacing: '-0.03em',
    },
    courseInsightGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '16px',
    },
    courseInsightCard: {
      borderRadius: '20px',
      padding: '22px',
      background: 'rgba(30, 41, 59, 0.9)',
      border: '1px solid rgba(148, 163, 184, 0.15)',
      color: '#e2e8f0',
      minHeight: '160px',
      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      cursor: 'default',
    },
    courseInsightTitle: {
      margin: 0,
      fontSize: '1.1rem',
      fontWeight: 700,
      color: '#f8fafc',
    },
    courseInsightText: {
      margin: '14px 0 0',
      color: '#cbd5e1',
      lineHeight: 1.7,
      fontSize: '0.95rem',
    },
    courseTitle: {
      margin: 0,
      fontSize: '1.25rem',
      lineHeight: 1.25,
      color: '#f8fafc',
    },
    courseDesc: {
      margin: '16px 0 0',
      color: '#cbd5e1',
      lineHeight: 1.7,
      fontSize: '0.96rem',
    },
    courseFooter: {
      marginTop: '22px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: '#cbd5e1',
      fontSize: '0.9rem',
      gap: '14px',
      flexWrap: 'wrap',
    },
    courseActionRow: {
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap',
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    courseMetaRow: {
      display: 'flex',
      gap: '14px',
      marginTop: '14px',
      flexWrap: 'wrap',
      color: '#94a3b8',
      fontSize: '0.95rem',
    },
    courseMetaText: {
      background: 'rgba(255,255,255,0.06)',
      padding: '8px 12px',
      borderRadius: '999px',
      color: '#cbd5e1',
      fontWeight: 600,
    },
    courseButton: {
      border: 'none',
      borderRadius: '999px',
      background: '#2563eb',
      color: '#fff',
      padding: '10px 18px',
      cursor: 'pointer',
      fontWeight: 700,
    },
    courseSecondaryButton: {
      border: '1px solid rgba(255,255,255,0.18)',
      borderRadius: '999px',
      background: 'transparent',
      color: '#bfdbfe',
      padding: '10px 18px',
      cursor: 'pointer',
      fontWeight: 700,
    },
    heroCard: {
      padding: '32px',
      borderRadius: '32px',
      background: 'rgba(15, 23, 42, 0.95)',
      border: '1px solid rgba(148,163,184,0.12)',
      boxShadow: '0 16px 40px rgba(15, 23, 42, 0.22)',
      minHeight: '360px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      cursor: 'pointer',
    },
    heroCardHover: {
      boxShadow: '0 32px 120px rgba(15, 23, 42, 0.55)',
      transform: 'translateY(-6px)',
    },
    heroCardTitle: {
      margin: 0,
      marginRight: '20px',
      fontSize: '1.45rem',
      color: '#e2e8f0',
    },
    heroCardText: {
      margin: '20px 0 0',
      color: '#cbd5e1',
      lineHeight: 1.75,
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: '18px',
      marginTop: '30px',
    },
    statCard: {
      background: 'rgba(30, 41, 59, 0.85)',
      borderRadius: '22px',
      padding: '18px 20px',
      border: '1px solid rgba(148,163,184,0.1)',
      color: '#e2e8f0',
      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      cursor: 'pointer',
      boxShadow: '0 8px 24px rgba(15, 23, 42, 0.2)',
    },
    statCardHover: {
      boxShadow: '0 16px 60px rgba(15, 23, 42, 0.45)',
      transform: 'translateY(-4px)',
    },
    statNumber: {
      fontSize: '1.9rem',
      fontWeight: 700,
      margin: 0,
      color: '#f1f5f9',
    },
    statLabel: {
      margin: '10px 0 0',
      fontSize: '0.95rem',
      color: '#cbd5e1',
    },
    iconButton: {
      background: 'transparent',
      border: 'none',
      color: '#1d4ed8',
      cursor: 'pointer',
      fontSize: '0.95rem',
      padding: '10px 12px',
      borderRadius: '10px',
      transition: 'background 0.2s ease, color 0.2s ease, transform 0.2s ease',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: '0 0 auto',
      minWidth: 'auto',
      minHeight: 'auto',
    },
    settingsContainer: {
      position: 'relative',
    },
    socialSection: {
      marginTop: '48px',
      padding: '40px 0',
      textAlign: 'center',
      borderTop: '1px solid rgba(148, 163, 184, 0.15)',
    },
    socialHeading: {
      fontSize: '1.4rem',
      margin: '0 0 24px',
      color: '#f8fafc',
      letterSpacing: '-0.02em',
    },
    socialLinks: {
      display: 'flex',
      gap: '18px',
      justifyContent: 'center',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    socialIcon: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      background: 'rgba(59, 130, 246, 0.1)',
      border: '1px solid rgba(59, 130, 246, 0.3)',
      color: '#60a5fa',
      fontSize: '1.4rem',
      textDecoration: 'none',
      transition: 'all 0.25s ease',
      cursor: 'pointer',
    },
    socialIconHover: {
      background: 'rgba(59, 130, 246, 0.25)',
      transform: 'translateY(-4px)',
      boxShadow: '0 12px 30px rgba(59, 130, 246, 0.2)',
    },
  }

  return (
    <div style={styles.container}>
      <div style={styles.overlay}>
        <header style={styles.navbar}>
          <div style={styles.logo}>Binary Brains</div>
          <div style={styles.navLinks}>
            <Link
              to="/Notebook"
              style={styles.link}
              title="Home"
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
            >
              HOME
            </Link>
            <a
              href="/about"
              style={styles.link}
              title="About"
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
            >
              ABOUT
            </a>
            <a
              href="/contact"
              style={styles.link}
              title="Contact"
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
            >
              CONTACT
            </a>
            <a
              href="/profile"
              style={styles.link}
              title="Profile"
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
            >
              PROFILE
            </a>
            <Link
              to="/settings"
              style={styles.link}
              title="Settings"
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,100,100,0.18)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
            >
              SETTINGS
            </Link>
          </div>
        </header>

        <section style={styles.hero}>
          <div style={styles.heroText}>
            <div
              style={{
                ...styles.badge,
                ...(badgeHovered ? styles.badgeHover : {}),
              }}
              onMouseEnter={() => setBadgeHovered(true)}
              onMouseLeave={() => setBadgeHovered(false)}
            >
              Web Designing & Development Courses
            </div>
            <h1 style={styles.title}>Build modern websites with Binary Brains.</h1>
            <p style={styles.subtitle}>
              Level up your design and development skills with guided courses, expert tutorials, and real-world project templates.
              Discover the tools and workflows used by top creators and launch your own digital brand.
            </p>

          </div>

          <div
            style={{
              ...styles.heroCard,
              ...(heroCardHovered ? styles.heroCardHover : {}),
            }}
            onMouseEnter={() => setHeroCardHovered(true)}
            onMouseLeave={() => setHeroCardHovered(false)}
          >
            <div>
              <h2 style={styles.heroCardTitle}>Why Binary Brains?</h2>
              <p style={styles.heroCardText}>
                Focus on responsive layouts, modern animations, and full-stack development—all in a single learning hub.
                Binary Brains helps you transform concepts into polished projects faster.
                 Focus on responsive layouts, modern animations, and full-stack development—all in a single learning hub.
                Binary Brains helps you transform concepts into polished projects faster.
                 Focus on responsive layouts, modern animations, and full-stack development—all in a single learning hub.
                Binary Brains helps you transform concepts into polished projects faster.

              </p>
            </div>

            <div style={styles.statsGrid}>
              <div
                style={{
                  ...styles.statCard,
                  ...(statCard1Hovered ? styles.statCardHover : {}),
                }}
                onMouseEnter={() => setStatCard1Hovered(true)}
                onMouseLeave={() => setStatCard1Hovered(false)}
              >
                <p style={styles.statNumber}>{notes.length}</p>
                <p style={styles.statLabel}>Saved Notebooks</p>
              </div>
              <div
                style={{
                  ...styles.statCard,
                  ...(statCard2Hovered ? styles.statCardHover : {}),
                }}
                onMouseEnter={() => setStatCard2Hovered(true)}
                onMouseLeave={() => setStatCard2Hovered(false)}
              >
                <p style={styles.statNumber}>4+</p>
                <p style={styles.statLabel}>Course Paths</p>
              </div>
            </div>
          </div>
        </section>

        <section style={styles.courseSection}>
          <h2 style={styles.courseHeading}>Explore popular courses</h2>
          <div style={styles.courseGrid}>
            {selectedCourse && (
              <div style={styles.courseDetailPanel}>
                <div style={styles.courseDetailHeader}>
                  <h3 style={styles.courseDetailTitle}>{selectedCourse.title}</h3>
                  <span style={styles.courseDetailBadge}>{selectedCourse.paymentType}</span>
                </div>
                <p style={styles.courseDetailMeta}>Price: {selectedCourse.price}</p>
                <p style={styles.courseDetailText}>
                  {selectedCourse.details}
                </p>
                <p style={styles.courseDetailMeta}>
                  {purchaseIntent
                    ? `Do you want to buy this course for ${selectedCourse.price} using ${selectedCourse.paymentType}?`
                    : `Review the course details and choose Buy to proceed with the purchase.`}
                </p>
                <div style={styles.courseDetailActions}>
                  <button onClick={handleConfirmPurchase} style={styles.courseButton}>
                    {purchaseIntent ? 'Confirm Purchase' : `Buy ${selectedCourse.title}`}
                  </button>
                  <button onClick={handleCloseCoursePanel} style={styles.courseSecondaryButton}>Close</button>
                </div>
              </div>
            )}
            {[
              {
                label: 'Design',
                title: 'Responsive Web UI',
                desc: 'Learn grid systems, layouts, typography, and interactions for fast modern websites.',
                info: '8 lessons',
                price: '₹7,499',
                paymentType: 'One-time',
                details: 'Includes 8 hands-on lessons, responsive layout patterns, and a final portfolio-ready landing page project.',
              },
              {
                label: 'Development',
                title: 'React Frontend Mastery',
                desc: 'Build reusable components, stateful pages, and smooth UI with React and Vite.',
                info: '12 lessons',
                price: '₹9,999',
                paymentType: 'One-time',
                details: 'Covers React hooks, component architecture, state management, and deploying a full frontend app.',
              },
              {
                label: 'Tools',
                title: 'UX & Visual Design',
                desc: 'Create striking user experiences with color systems, spacing, and animation design.',
                info: '7 lessons',
                price: '₹6,499',
                paymentType: 'One-time',
                details: 'Focuses on visual hierarchy, typography, and design systems for polished, professional interfaces.',
              },
              {
                label: 'Full Stack',
                title: 'Web App Deployment',
                desc: 'Connect your frontend to backend APIs and launch live projects with cloud-ready setup.',
                info: '9 lessons',
                price: '₹10,999',
                paymentType: 'One-time',
                details: 'Teaches deployment, API integration, and best practices for launching secure production web apps.',
              },
            ].map((course) => (
              <div key={course.title} style={styles.courseCard}>
                <div>
                  <p style={styles.courseLabel}>{course.label}</p>
                  <h3 style={styles.courseTitle}>{course.title}</h3>
                  <p style={styles.courseDesc}>{course.desc}</p>
                  <div style={styles.courseMetaRow}>
                    <span style={styles.courseMetaText}>{course.price}</span>
                    <span style={styles.courseMetaText}>{course.paymentType}</span>
                  </div>
                </div>
                <div style={styles.courseFooter}>
                  <span>{course.info}</span>
                  <div style={styles.courseActionRow}>
                    <button onClick={() => handleBuyCourse(course)} style={styles.courseButton}>Buy Now</button>
                    <button onClick={() => handleShowCourseDetails(course)} style={styles.courseSecondaryButton}>Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '28px' }}>
            <a href="/courses" style={{
              ...styles.primaryButton,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              background: 'transparent',
              boxShadow: 'none',
              color: '#bfdbfe',
              border: 'none',
            }}>
              Explore Courses
            </a>
          </div>
        </section>

        <section style={styles.featureSection}>
          <h2 style={styles.featureHeading}>More from Binary Brains</h2>
          <div style={styles.featureGrid}>
            <div style={styles.featureCard}>
              <h3 style={styles.featureCardTitle}>Live Project Workflows</h3>
              <p style={styles.featureCardText}>
                Build real-world sites using modern stacks, then review your work with guided project checklists.
              </p>
            </div>
            <div style={styles.featureCard}>
              <h3 style={styles.featureCardTitle}>Mentor Feedback</h3>
              <p style={styles.featureCardText}>
                Get expert review notes on your progress and personalised next steps for faster improvement.
              </p>
            </div>
            <div style={styles.featureCard}>
              <h3 style={styles.featureCardTitle}>Career Prep</h3>
              <p style={styles.featureCardText}>
                Prepare for interviews, portfolio reviews, and live client-style presentations with confidence.
              </p>
            </div>
          </div>
        </section>

        <section style={styles.courseInsightSection}>
          <h2 style={styles.courseInsightHeading}>Course Highlights</h2>
          <div style={styles.courseInsightGrid}>
            <div style={styles.courseInsightCard}>
              <h3 style={styles.courseInsightTitle}>Hands-on Learning</h3>
              <p style={styles.courseInsightText}>
                Each course is built around projects, exercises, and real examples so you learn by doing, not just reading.
              </p>
            </div>
            <div style={styles.courseInsightCard}>
              <h3 style={styles.courseInsightTitle}>Online Classes</h3>
              <p style={styles.courseInsightText}>
                Join live sessions, watch guided tutorials, and access recorded lessons from anywhere on your schedule.
              </p>
            </div>
            <div style={styles.courseInsightCard}>
              <h3 style={styles.courseInsightTitle}>Classroom Environment</h3>
              <p style={styles.courseInsightText}>
                Experience collaborative learning with group discussions, shared exercises, and instructor-led demos.
              </p>
            </div>
            <div style={styles.courseInsightCard}>
              <h3 style={styles.courseInsightTitle}>Support from Teachers</h3>
              <p style={styles.courseInsightText}>
                Get direct feedback from mentors, ask questions in sessions, and receive clear guidance on your progress.
              </p>
            </div>
            <div style={styles.courseInsightCard}>
              <h3 style={styles.courseInsightTitle}>Expert-led Modules</h3>
              <p style={styles.courseInsightText}>
                Follow lesson paths designed by industry professionals to master the tools and concepts used in modern development.
              </p>
            </div>
            <div style={styles.courseInsightCard}>
              <h3 style={styles.courseInsightTitle}>Career Growth</h3>
              <p style={styles.courseInsightText}>
                Gain practical skills, portfolio-ready projects, and the confidence to pursue your next role or freelance client.
              </p>
            </div>
          </div>
        </section>

        <section style={styles.socialSection}>
          <h2 style={styles.socialHeading}>Follow Us</h2>
          <div style={styles.socialLinks}>
            <a
              href="https://instagram.com/rehan_rk192"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.socialIcon,
                ...(socialHovered.instagram ? styles.socialIconHover : {}),
              }}
              onMouseEnter={() => setSocialHovered({ ...socialHovered, instagram: true })}
              onMouseLeave={() => setSocialHovered({ ...socialHovered, instagram: false })}
              title="Instagram"
            >
              📷
            </a>
            <a
              href="https://facebook.com/rehan_rk192"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.socialIcon,
                ...(socialHovered.facebook ? styles.socialIconHover : {}),
              }}
              onMouseEnter={() => setSocialHovered({ ...socialHovered, facebook: true })}
              onMouseLeave={() => setSocialHovered({ ...socialHovered, facebook: false })}
              title="Facebook"
            >
              f
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.socialIcon,
                ...(socialHovered.youtube ? styles.socialIconHover : {}),
              }}
              onMouseEnter={() => setSocialHovered({ ...socialHovered, youtube: true })}
              onMouseLeave={() => setSocialHovered({ ...socialHovered, youtube: false })}
              title="YouTube"
            >
              ▶
            </a>
            <a
              href="https://wa.me"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.socialIcon,
                ...(socialHovered.whatsapp ? styles.socialIconHover : {}),
              }}
              onMouseEnter={() => setSocialHovered({ ...socialHovered, whatsapp: true })}
              onMouseLeave={() => setSocialHovered({ ...socialHovered, whatsapp: false })}
              title="WhatsApp"
            >
              💬
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.socialIcon,
                ...(socialHovered.twitter ? styles.socialIconHover : {}),
              }}
              onMouseEnter={() => setSocialHovered({ ...socialHovered, twitter: true })}
              onMouseLeave={() => setSocialHovered({ ...socialHovered, twitter: false })}
              title="Twitter"
            >
              𝕏
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Notebook;