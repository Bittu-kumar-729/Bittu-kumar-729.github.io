import { useEffect, useState } from 'react'
import { github, filters, filterProjects, skills } from './data.js'

const nav = [['About', 'about'], ['Projects', 'projects'], ['Skills', 'skills'], ['Education', 'education']]

function ThemeButton({ theme, onToggle }) {
  return <button className="theme-button" type="button" onClick={onToggle} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title={theme === 'dark' ? 'Light theme' : 'Dark theme'}>
    <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
  </button>
}

function Header({ theme, onToggle }) {
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    const close = event => { if (event.key === 'Escape') setMenu(false) }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [])
  return <header className="site-header">
    <div className="wrap header-inner">
      <a className="brand" href="#home" aria-label="Bittu Kumar — home"><span className="brand-mark">bk<span>.</span></span><span>Bittu Kumar</span></a>
      <nav id="main-nav" className={menu ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
        {nav.map(([label, id]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{label}</a>)}
        <a href="#contact" onClick={() => setMenu(false)}>Contact</a>
      </nav>
      <div className="header-actions">
        <ThemeButton theme={theme} onToggle={onToggle}/>
        <button type="button" className="menu-button" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="main-nav"><span/><span/></button>
      </div>
    </div>
  </header>
}

function Hero() {
  const [photoError, setPhotoError] = useState(false)
  return <section id="home" className="hero wrap">
    <div className="hero-copy">
      <p className="eyebrow"><span className="dot"/> B.Tech CSE (AI & ML) · Class of 2028</p>
      <h1>Hi, I'm <br/><span>Bittu Kumar.</span></h1>
      <p className="hero-role">Aspiring software engineer</p>
      <p className="hero-description">I study artificial intelligence and machine learning at Haldia Institute of Technology, while building a foundation in problem-solving and web development.</p>
      <div className="hero-actions">
        <a href="#projects" className="button primary">Explore my work <span aria-hidden="true">↘</span></a>
        <a href={github} className="button secondary">GitHub profile <span aria-hidden="true">↗</span></a>
      </div>
      <div className="hero-meta"><span>Haldia, West Bengal, India</span><span>Interested in software engineering internships</span></div>
    </div>
    <div className="portrait-block">
      <div className="portrait">
        {!photoError ? <img src="https://avatars.githubusercontent.com/u/199435273?v=4" alt="Bittu Kumar's GitHub profile photo" width="460" height="460" onError={() => setPhotoError(true)} /> : <span className="portrait-initials" aria-label="Bittu Kumar">BK.</span>}
      </div>
      <div className="portrait-caption"><div><strong>Bittu Kumar</strong><span>Computer Science & Engineering</span></div><span className="portrait-code" aria-hidden="true">&lt;/&gt;</span></div>
    </div>
  </section>
}

function Preview({ id }) {
  if (id === 'daylist') return <div className="project-visual task-visual" aria-hidden="true">
    <div className="mini-app">
      <div className="mini-top"><strong>daylist.</strong><span>My tasks</span></div>
      <div className="mini-heading">A little progress every day.</div>
      <div className="mini-progress"><span>2 of 4 tasks completed</span><span>50%</span></div><div className="progress-line"><i/></div>
      {['Practice Java arrays', 'Review React hooks', 'Build a new feature'].map((task, i) => <div key={task} className="mini-task"><span className={i === 0 ? 'mini-check checked' : 'mini-check'}>{i === 0 ? '✓' : ''}</span><span>{task}</span><span className={'mini-priority p' + i}>{['Done','High','Normal'][i]}</span></div>)}
    </div>
  </div>
  if (id === 'skylens') return <div className="project-visual weather-visual" aria-hidden="true">
    <div className="mini-weather"><div className="mini-top"><strong>skylens.</strong><span>°C</span></div><div className="mini-location">Kolkata, India</div><div className="mini-weather-row"><div><b>26°</b><span>Partly cloudy</span></div><div className="sun-cloud">☀</div></div><div className="mini-days">{['Mon','Tue','Wed','Thu','Fri'].map((day, i) => <div key={day}><span>{day}</span><b>{i % 2 ? '☁' : '☀'}</b><strong>{[27,25,26,28,27][i]}°</strong></div>)}</div><small>Illustrative interface</small></div>
  </div>
  return <div className={'project-visual foundations-visual ' + id} aria-hidden="true">
    <div className="mini-code"><div className="mini-top"><strong>{id === 'dsa' ? 'Array.java' : 'index.html'}</strong><span>{id === 'dsa' ? 'Java' : 'HTML'}</span></div>
      <pre>{id === 'dsa' ? 'int[] arr = {3, 1, 4, 2};\n\nfor (int value : arr) {\n    System.out.println(value);\n}' : '<main>\n  <h1>Hello, web!</h1>\n  <p>Learning by building.</p>\n</main>'}</pre>
    </div>
  </div>
}

function ProjectCard({ project }) {
  return <article className="project-card">
    <Preview id={project.id}/>
    <div className="project-body"><p className="project-subtitle">{project.subtitle}</p><h3>{project.title}</h3><p>{project.description}</p>
      <ul className="tags" aria-label="Technologies">{project.technologies.map(item => <li key={item}>{item}</li>)}</ul>
      <a className="text-link" href={project.url}>View source on GitHub <span aria-hidden="true">↗</span></a>
    </div>
  </article>
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const filtered = filterProjects(filter)
  return <section id="projects" className="section wrap">
    <div className="section-header"><div><p className="eyebrow">Selected work</p><h2>Projects & practice</h2></div><a className="text-link" href={github + '?tab=repositories'}>All repositories <span aria-hidden="true">↗</span></a></div>
    <p className="section-description">Applications and learning repositories that document my progress as a developer.</p>
    <div className="filters" role="group" aria-label="Filter projects">{filters.map(item => <button type="button" key={item} aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</button>)}</div>
    <div className="project-grid" aria-live="polite">{filtered.map(project => <ProjectCard key={project.id} project={project}/>)}</div>
  </section>
}

function About() {
  return <section id="about" className="section about-section"><div className="wrap about-grid"><div><p className="eyebrow">About me</p><h2>Learning by<br className="desktop-br"/> doing.</h2></div><div><p className="about-lead">I'm a Computer Science and Engineering undergraduate specializing in AI & ML at Haldia Institute of Technology.</p><p>I am from Vaishali, Bihar. My current focus is improving my Java problem-solving skills, developing practical frontend applications with React, and exploring applied machine learning. I enjoy playing chess, too.</p><p>My goal is to become a competent software engineering professional and gain practical industry experience while contributing to useful technology.</p></div></div></section>
}

function Skills() {
  return <section id="skills" className="section wrap"><div className="section-header"><div><p className="eyebrow">Technical foundation</p><h2>Skills I'm developing</h2></div></div><div className="skill-grid">{skills.map(group => <article className="skill-card" key={group.title}><h3>{group.title}</h3><ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
}

function Education() {
  return <section id="education" className="section education-section"><div className="wrap"><p className="eyebrow">Background</p><h2>Education & certification</h2><div className="education-grid">
    <article className="education-card"><p className="label">Education · Expected 2028</p><h3>B.Tech in Computer Science & Engineering</h3><p>Artificial Intelligence & Machine Learning</p><strong>Haldia Institute of Technology</strong><p>Haldia, West Bengal</p></article>
    <article className="education-card"><p className="label">Certification · October 2025</p><h3>Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate</h3><p>Oracle</p><strong>AI and machine learning foundations</strong><p>LLMs, machine learning and OCI AI services</p></article>
  </div></div></section>
}

function Contact() {
  return <section id="contact" className="section wrap contact"><div><p className="eyebrow">Contact</p><h2>Let's connect.</h2><p>Interested in software engineering internships, learning opportunities and open-source collaboration.</p></div><a href={github} className="button primary">Find me on GitHub <span aria-hidden="true">↗</span></a></section>
}

function currentTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch { /* Storage may be unavailable. */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {
  const [theme, setTheme] = useState(currentTheme)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Theme still works. */ }
  }, [theme])
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <Header theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')}/>
    <main id="main"><Hero/><Projects/><About/><Skills/><Education/><Contact/></main>
    <footer className="footer"><div className="wrap footer-inner"><span>© {new Date().getFullYear()} Bittu Kumar</span><a href="#home">Back to top ↑</a></div></footer>
  </>
}
