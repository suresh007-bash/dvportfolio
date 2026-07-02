import { useEffect, useState } from 'react'
import profilePhoto from './profile-photo.jpeg'
import {
  FaBriefcase,
  FaGraduationCap,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub
} from 'react-icons/fa'
import { SiPython, SiMysql, SiDocker } from 'react-icons/si'

const profile = {
  name: 'Dhivya Varshini D',
  title: 'Aspiring Business Analyst | Data Analytics Enthusiast',
  location: 'Tirunelveli, Tamil Nadu, India',
  email: 'dhivya.durairaj21@gmail.com',
  phone: '+91 7871 5292 35',
  summary:
    'Aspiring Business Analyst and Computer Science Engineering student with knowledge of data analysis, problem-solving, and software development. Passionate about transforming data into actionable insights and supporting business decisions through analytical thinking and technology-driven solutions.',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dhivya-varshini-d-a7a60128a/' },
    { label: 'GitHub', url: 'https://github.com/Dhivya-Varshini-D' }
  ]
}

const skills = [
  { title: 'Business Analytics', icon: <FaBriefcase /> },
  { title: 'Data Analytics', icon: <SiPython /> },
  { title: 'Web Development', icon: <FaGithub /> },
  { title: 'Database Management', icon: <SiMysql /> },
  { title: 'DevOps', icon: <SiDocker /> }
]

const certifications = [
  {
    title: 'Business Analytics - Internshala',
    description: 'Completed a focused training program in business analytics and data-driven decision making.'
  },
  {
    title: 'Database Management System - Infosys Springboard',
    description: 'Learned relational database concepts, SQL queries, and data modeling techniques.'
  }
]

const projects = [
  {
    title: 'Image-Based Traffic Condition Classification',
    description:
      'Built a traffic scene classification system using feature engineering, deep feature extraction (MobileNetV2), and Random Forest to detect accident, dense traffic, fire, and sparse traffic conditions.'
  },
  {
    title: 'ReferShelf – Educational Resource Sharing Platform',
    description:
      'Developed a MERN stack platform for users to share, explore, rate, and comment on educational resources.'
  },
  {
    title: 'Codebase Explorer (Ongoing)',
    description:
      'Building a static analysis-driven platform for Python codebases to analyze structure, dependencies, and architecture without relying on LLMs.'
  }
]

const education = [
  {
    degree: 'Bachelor of Engineering – Computer Science and Engineering',
    school: 'National Engineering College, Kovilpatti',
    date: '2023 – 2027',
    details: 'Specialization: Business Analytics'
  },
  {
    degree: 'HSC',
    school: 'Sri Jayendra Swamigal Silver Jubilee Matric Higher Secondary School, Tirunelveli',
    date: '2022 – 2023',
    details: 'Percentage: 79.33%, Cut-off: 149'
  },
  {
    degree: 'SSLC',
    school: 'A.U.P.E.T Chinmaya Vidyalaya Matric Higher Secondary School, Tirunelveli',
    date: '2020 – 2021',
    details: 'Result: Pass'
  }
]

const interests = [
  'Excel',
  'SQL',
  'Power BI',
  'Python',
  'C/C++',
  'ETL',
  'Data Cleaning',
  'Data Visualization',
  'Machine Learning',
  'Git/GitHub',
  'Docker'
]

const extracurricular = [
  'Active NSS Volunteer participating in community service activities and special camp programs.'
]

function App() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const timeout = window.setTimeout(() => setMounted(true), 80)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.18
      }
    )

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))

    return () => {
      window.clearTimeout(timeout)
      observer.disconnect()
    }
  }, [])

  return (
    <div className={`page-shell ${mounted ? 'page-shell--mounted' : ''}`}>
      <div className="hero-panel">
        <div className="hero-copy reveal">
          <p className="eyebrow">Career Objective</p>
          <h1>{profile.name}</h1>
          <h2>{profile.title}</h2>
          <p className="hero-text">{profile.summary}</p>
          <div className="hero-actions reveal">
            <a className="button button--primary" href="#contact">
              Contact Me
            </a>
            <a className="button button--secondary" href="#resume">
              View Resume
            </a>
          </div>
          <div className="hero-details reveal">
            <span>
              <FaMapMarkerAlt /> {profile.location}
            </span>
            <span>
              <FaEnvelope /> {profile.email}
            </span>
          </div>
        </div>
        <div className="profile-card reveal">
          <div className="profile-image" aria-hidden="true">
            <img src={profilePhoto} alt="Dhivya Varshini D" className="profile-photo" />
          </div>
          <div className="profile-info">
            <h3>Profile Overview</h3>
            <p>{profile.summary}</p>
            <div className="profile-contact">
              <div>
                <strong>Email</strong>
                <span>{profile.email}</span>
              </div>
              <div>
                <strong>Phone</strong>
                <span>{profile.phone}</span>
              </div>
            </div>
            <div className="profile-socials">
              {profile.socials.map((social) => (
                <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="section resume reveal" id="resume">
        <div className="section-header reveal">
          <span>01</span>
          <h2>Resume</h2>
        </div>

        <div className="resume-grid reveal">
          <div className="resume-block">
            <div className="resume-card">
              <h3>Education</h3>
              {education.map((item) => (
                <div key={item.degree} className="timeline-item">
                  <div className="timeline-date">{item.date}</div>
                  <div>
                    <strong>{item.degree}</strong>
                    <p className="timeline-company">{item.school}</p>
                    <p>{item.details}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="resume-card">
              <h3>Certifications</h3>
              {certifications.map((cert) => (
                <div key={cert.title} className="timeline-item">
                  <strong>{cert.title}</strong>
                  <p>{cert.description}</p>
                </div>
              ))}
            </div>

            <div className="resume-card">
              <h3>Projects</h3>
              {projects.map((project) => (
                <div key={project.title} className="timeline-item">
                  <strong>{project.title}</strong>
                  <p>{project.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="resume-sidebar">
            <div className="resume-card">
              <h3>
                <FaBriefcase /> Technical Skills
              </h3>
              <div className="skills-grid-sidebar">
                {skills.map((skill) => (
                  <div key={skill.title} className="skill-pill">
                    {skill.icon}
                    <span>{skill.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="resume-card">
              <h3>
                <FaGraduationCap /> Areas of Interest
              </h3>
              <div className="interest-list">
                {interests.map((interest) => (
                  <span key={interest} className="interest-pill">
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="resume-card">
              <h3>Extracurricular</h3>
              {extracurricular.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section contact reveal" id="contact">
        <div className="section-header reveal">
          <span>02</span>
          <h2>Contact</h2>
        </div>
        <div className="contact-panel reveal">
          <div>
            <p>Seeking internship and placement opportunities in business analytics and data-driven roles.</p>
            <p>Connect to discuss analytics projects, business intelligence, or visualization work.</p>
          </div>
          <a href={`mailto:${profile.email}`} className="button button--primary">
            {profile.email}
          </a>
        </div>
      </section>
    </div>
  )
}

export default App
