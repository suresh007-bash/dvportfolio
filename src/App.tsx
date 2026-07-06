import { useEffect, useRef, useState } from 'react'
import profilePhoto from './profile-photo.jpeg'
import {
  FaBriefcase,
  FaGraduationCap,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaWhatsapp,
  FaLinkedin,
  FaExternalLinkAlt
} from 'react-icons/fa'
import { SiPython, SiMysql, SiDocker, SiPowerbi, SiGit } from 'react-icons/si'
import { TbBrandExcel } from 'react-icons/tb'
import ScrollStack, { ScrollStackItem } from './ScrollStack'
import LightRays from './LightRays'

const profile = {
  name: 'Dhivya Varshini D',
  title: 'Aspiring Business Analyst | Data Analytics Enthusiast',
  location: 'Tirunelveli, Tamil Nadu, India',
  email: 'dhivya.durairaj21@gmail.com',
  phone: '+91 7871 5292 35',
  summary:
    'Aspiring Business Analyst and Computer Science Engineering student with knowledge of data analysis, problem-solving, and software development. Passionate about transforming data into actionable insights and supporting business decisions through analytical thinking and technology-driven solutions.',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dhivya-varshini-d-a7a60128a/', icon: <FaLinkedin /> },
    { label: 'GitHub', url: 'https://github.com/Dhivya-Varshini-D', icon: <FaGithub /> }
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
    title: 'Business Analytics – Internshala',
    description: 'Completed a focused training program in business analytics and data-driven decision making.'
  },
  {
    title: 'Database Management System – Infosys Springboard',
    description: 'Learned relational database concepts, SQL queries, and data modeling techniques.'
  }
]

const projects = [
  {
    title: 'Image-Based Traffic Condition Classification',
    description:
      'Built a traffic scene classification system using feature engineering, deep feature extraction (MobileNetV2), and Random Forest to detect accident, dense traffic, fire, and sparse traffic conditions.',
    tags: ['Python', 'MobileNetV2', 'Random Forest', 'ML'],
    accent: 'violet'
  },
  {
    title: 'ReferShelf – Educational Resource Sharing Platform',
    description:
      'Developed a MERN stack platform for users to share, explore, rate, and comment on educational resources.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    accent: 'blue'
  },
  {
    title: 'Codebase Explorer (Ongoing)',
    description:
      'Building a static analysis-driven platform for Python codebases to analyze structure, dependencies, and architecture without relying on LLMs.',
    tags: ['Python', 'AST', 'Static Analysis', 'Architecture'],
    accent: 'emerald'
  }
]

const education = [
  {
    degree: 'B.E – Computer Science and Engineering',
    school: 'National Engineering College, Kovilpatti',
    date: '2023 – 2027',
    details: 'Specialization: Business Analytics'
  },
  {
    degree: 'HSC',
    school: 'Sri Jayendra Swamigal Silver Jubilee Matric HSS, Tirunelveli',
    date: '2022 – 2023',
    details: 'Percentage: 79.33% · Cut-off: 149'
  },
  {
    degree: 'SSLC',
    school: 'A.U.P.E.T Chinmaya Vidyalaya Matric HSS, Tirunelveli',
    date: '2020 – 2021',
    details: 'Result: Pass'
  }
]

const interests = [
  'Excel', 'SQL', 'Power BI', 'Python', 'C/C++',
  'ETL', 'Data Cleaning', 'Data Visualization',
  'Machine Learning', 'Git/GitHub', 'Docker'
]

const extracurricular = [
  'Active NSS Volunteer participating in community service activities and special camp programs.'
]

const WHATSAPP_URL =
  'https://wa.me/917871529235?text=Hi%20Dhivya!%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect.'

function App() {
  const [mounted, setMounted] = useState(false)
  const scrollProgressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timeout = window.setTimeout(() => setMounted(true), 80)

    /* Scroll progress bar */
    const onScroll = () => {
      const el = scrollProgressRef.current
      if (!el) return
      const scrolled = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      el.style.width = total > 0 ? `${(scrolled / total) * 100}%` : '0%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    /* Reveal on scroll */
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <div className={`page-shell ${mounted ? 'page-shell--mounted' : ''}`}>
      {/* ── Dynamic Ambient Background ── */}
      <div className="fixed-background">
        <LightRays
          raysOrigin="top-center"
          raysColor="#4f7dff"
          raysSpeed={1.0}
          lightSpread={1.5}
          rayLength={2.5}
          followMouse={true}
          mouseInfluence={0.15}
          className="ambient-rays"
        />
      </div>

      {/* ── Scroll progress ── */}
      <div className="scroll-progress" ref={scrollProgressRef} aria-hidden="true" />

      {/* ── Background orbs ── */}
      <div className="bg-orb bg-orb--1" aria-hidden="true" />
      <div className="bg-orb bg-orb--2" aria-hidden="true" />
      <div className="bg-orb bg-orb--3" aria-hidden="true" />

      {/* ════════════════════════════════
          HERO
      ════════════════════════════════ */}
      <div className="hero-panel">
        <div className="hero-copy reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Career Objective
          </p>
          <h1 className="gradient-heading">{profile.name}</h1>
          <h2 className="hero-subtitle">{profile.title}</h2>
          <p className="hero-text">{profile.summary}</p>
          <div className="hero-actions reveal">
            <a className="button button--primary" href="#contact">
              Contact Me
            </a>
            <a
              className="button button--whatsapp"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp />
              WhatsApp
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
          <div className="social-row reveal">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.url} className="social-link" target="_blank" rel="noreferrer">
                {s.icon}
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="profile-card reveal">
          <div className="profile-image" aria-hidden="true">
            <img src={profilePhoto} alt="Dhivya Varshini D" className="profile-photo" />
            <div className="profile-ring" aria-hidden="true" />
          </div>
          <div className="profile-info">
            <h3>Profile Overview</h3>
            <p>{profile.summary}</p>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════
          RESUME
      ════════════════════════════════ */}
      <section className="section resume reveal" id="resume">
        <div className="section-header reveal">
          <span className="section-num">01</span>
          <h2>Resume</h2>
          <div className="section-line" />
        </div>

        <div className="resume-grid reveal">
          <div className="resume-block">
            <div className="resume-card">
              <h3>
                <FaGraduationCap />
                Education
              </h3>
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
              <h3>🏅 Certifications</h3>
              {certifications.map((cert) => (
                <div key={cert.title} className="timeline-item">
                  <strong>{cert.title}</strong>
                  <p>{cert.description}</p>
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
              <h3>🌱 Extracurricular</h3>
              {extracurricular.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          FEATURED PROJECTS — full-page ScrollStack
      ════════════════════════════════ */}
      <section className="section projects-scroll" id="projects">
        <div className="section-header reveal">
          <span className="section-num">02</span>
          <h2>Featured Projects</h2>
          <div className="section-line" />
        </div>
        <p className="projects-hint reveal">Scroll to explore ↓</p>

        <ScrollStack
          useWindowScroll={true}
          className="full-page-mode"
          itemDistance={180}
          itemScale={0.03}
          itemStackDistance={30}
          stackPosition="18%"
          scaleEndPosition="8%"
          baseScale={0.91}
          blurAmount={0.4}
        >
          {projects.map((project, idx) => (
            <ScrollStackItem
              key={project.title}
              itemClassName={`project-stack-card project-stack-card--${project.accent}`}
            >
              <div className="project-card-inner">
                <span className="project-index">0{idx + 1}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tech-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>



    </div>
  )
}

export default App
