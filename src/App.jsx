import { useEffect, useRef, useState } from "react";
import {
  github,
  contact,
  filters,
  filterProjects,
  skills,
  education,
  certifications
} from "./data.js";

const nav = [
  ["About", "about"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Education", "education"],
  ["Certifications", "certifications"],
  ["Contact", "contact"]
];

const iconPaths = {
  arrow: "M7 17 17 7M7 7h10v10",
  down: "M12 5v14m-6-6 6 6 6-6",
  code: "m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
  web: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  layers: "m12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5M3 16l9 5 9-5",
  brain: "M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V6a3 3 0 0 0-3-2zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1V6a3 3 0 0 1 3-2zM7 12h2m6 0h2",
  terminal: "M3 4h18v16H3zM7 9l3 3-3 3m6 0h4",
  database: "M4 6c0-2 4-4 8-4s8 2 8 4-4 4-8 4-8-2-8-4zm0 0v12c0 2 4 4 8 4s8-2 8-4V6M4 12c0 2 4 4 8 4s8-2 8-4",
  award: "M8 14 5 22l7-3 7 3-3-8M12 2a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 6v6m-3-3h6",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  phone: "M5 3h4l2 5-3 2a13 13 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2z",
  pin: "M12 22s7-7 7-13a7 7 0 1 0-14 0c0 6 7 13 7 13zM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  linkedin: "M4 9v11M4 4v.01M9 20V9h4v2c1-2 6-2 6 3v6",
  github: "M9 19c-4 1-4-2-6-2m12 5v-3a4 4 0 0 0-1-3c3-.3 6-1.5 6-6a5 5 0 0 0-1-3 5 5 0 0 0 0-4s-1 0-4 2a14 14 0 0 0-6 0C6 3 5 3 5 3a5 5 0 0 0 0 4 5 5 0 0 0-1 3c0 4.5 3 5.7 6 6a4 4 0 0 0-1 3v3",
  sun: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z",
  moon: "M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z",
  copy: "M8 8h12v12H8zM4 16H3V3h13v1",
  check: "m5 12 4 4L19 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  book: "M3 4h8c2 0 3 1 3 3v13c-1-2-3-3-5-3H3zm11 3c0-2 1-3 3-3h4v13h-4c-1 0-3 1-3 3",
  chevron: "m8 10 4 4 4-4"
};

function Icon({ name, size = 19, className = "" }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[name] || iconPaths.code} />
    </svg>
  );
}

const ResumeLink = ({ compact = false }) => (
  <a
    className={compact ? "button button-mini button-outline" : "button button-outline"}
    href="./resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Icon name="book" size={18} />
    {" View Résumé"}
  </a>
);

function Header({ theme, onToggle }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  // Keep the navigation in sync with the visible section.
  useEffect(() => {
    const handler = () => {
      const y = window.scrollY + 145;
      let current = "";
      for (const id of ["home", ...nav.map(([, id]) => id)]) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    const close = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    document.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", handler);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header className="site-header">
      <div className="wrap nav-inner">
        <a className="brand" href="#home" aria-label="Bittu Kumar home">
          <span className="brand-logo">BK<span>.</span></span>
          <span>Bittu<span className="brand-accent"> Kumar</span></span>
        </a>
        <nav
          id="main-nav"
          aria-label="Main navigation"
          className={open ? "nav-links open" : "nav-links"}
        >
          {nav.map(([label, id]) => (
            <a
              key={id}
              href={"#" + id}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button theme-button"
            type="button"
            title={theme === "dark" ? "Light theme" : "Dark theme"}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            onClick={onToggle}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <ResumeLink compact />
          <button
            className="icon-button menu-button"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [failed, setFailed] = useState(false);
  return (
    <section id="home" className="hero">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="status"><span className="status-dot" /> Open to internship opportunities</p>
          <p className="hero-intro">Hi, I'm</p>
          <h1>Bittu Kumar.</h1>
          <h2>Software Development <span>&amp; AI/ML</span></h2>
          <p className="hero-desc">
            A B.Tech CSE (AI &amp; ML) undergraduate at Haldia Institute of Technology. Building
            practical web applications, solving problems through code, and exploring the possibilities
            of applied artificial intelligence.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              {"Explore my work "}
              <Icon name="arrow" />
            </a>
            <ResumeLink />
          </div>
          <div className="social-links" aria-label="Social links">
            <a href={github}><Icon name="github" /> GitHub</a>
            <a href={contact.linkedin}><Icon name="linkedin" /> LinkedIn</a>
            <a href={"mailto:" + contact.email}><Icon name="mail" /> Email</a>
          </div>
          <div className="hero-location">
            <Icon name="pin" size={16} />
            <span>{contact.location}</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-shell">
            <div className="corner corner-tl" />
            <div className="corner corner-tr" />
            <div className="corner corner-bl" />
            <div className="corner corner-br" />
            <div className="portrait">
              {!failed ? (
                <img
                  src="https://avatars.githubusercontent.com/u/199435273?v=4"
                  alt="Portrait of Bittu Kumar"
                  width="460"
                  height="460"
                  fetchPriority="high"
                  onError={() => setFailed(true)}
                />
              ) : (
                <div className="portrait-fallback">BK</div>
              )}
              <div className="portrait-shade" />
            </div>
            <div className="portrait-caption">
              <div>
                <strong>Bittu Kumar</strong>
                <span>CSE (AI &amp; ML)</span>
              </div>
              <div className="portrait-icon">
                <Icon name="code" size={24} />
              </div>
            </div>
          </div>
        </div>
        <div className="hero-stats">
          <div>
            <strong>8.8<span>/10</span></strong>
            <span>Current CGPA</span>
          </div>
          <div>
            <strong>2028</strong>
            <span>Graduation year</span>
          </div>
          <div>
            <strong>04</strong>
            <span>Featured projects &amp; repositories</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title, description, children }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span />{kicker}</p>
        <h2>{title}</h2>
        {description && (
          <p className="section-description">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section wrap">
      <SectionTitle
        kicker="About"
        title={(
          <>Curiosity drives me.<br /><span>Code gives it direction.</span></>
        )}
      />
      <div className="about-grid">
        <div className="about-copy panel">
          <p className="about-lead">
            I'm an aspiring software engineering professional from Vaishali, Bihar, pursuing a B.Tech in
            Computer Science &amp; Engineering (AI &amp; ML) at Haldia Institute of Technology.
          </p>
          <p>
            My interests sit at the intersection of problem-solving, frontend development and artificial
            intelligence. I practise data structures and algorithms in Java and C, develop React
            applications, and explore machine learning, generative AI, and vector search through
            academic work and Oracle certifications.
          </p>
          <p>
            I value continuous learning, readable code and practical problem-solving. Outside
            technology, I enjoy playing chess, which helps me develop strategic thinking and
            concentration.
          </p>
        </div>
        <div className="focus-card panel">
          <div className="focus-intro">
            <span className="icon-tile"><Icon name="terminal" size={25} /></span>
            <h3>My current focus</h3>
          </div>
          <ul>
            <li>
              <span className="focus-mark"><Icon name="check" size={14} /></span>
              <div>
                <strong>Software development</strong>
                <p>React, JavaScript and responsive web applications.</p>
              </div>
            </li>
            <li>
              <span className="focus-mark"><Icon name="check" size={14} /></span>
              <div>
                <strong>Problem solving</strong>
                <p>Data structures, algorithms and interview preparation.</p>
              </div>
            </li>
            <li>
              <span className="focus-mark"><Icon name="check" size={14} /></span>
              <div>
                <strong>Applied AI</strong>
                <p>Machine learning fundamentals, generative AI and vector search.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

// Illustrative previews; the Live demo links open the actual applications.
function Preview({ id }) {
  if (id === "daylist") return (
    <div className="project-visual task-visual" aria-hidden="true">
      <div className="preview-window task-window">
        <div className="preview-top">
          <div className="window-dots">
            <i />
            <i />
            <i />
          </div>
          <span>Daylist</span>
        </div>
        <div className="task-preview-main">
          <div className="task-preview-side">
            <b>daylist.</b>
            <span>Personal planner</span>
            <div>All tasks</div>
            <div>Open</div>
            <div>Completed</div>
          </div>
          <div className="task-preview-body">
            <h4>Make time for what matters.</h4>
            <div className="preview-stat">
              <span>Progress</span>
              <strong>50%</strong>
            </div>
            <div className="progress-line">
              <i />
            </div>
            {[
              "Practise Java arrays",
              "Review React hooks",
              "Build a feature"
            ].map((name, i) => (
              <div className="preview-task" key={name}>
                <i className={i === 0 ? "done" : ""}>{i === 0 ? "✓" : ""}</i>
                <span>{name}</span>
                <small>
                  {["Done", "High", "Normal"][i]}
                </small>
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="preview-label">Interface illustration</span>
    </div>
  );
  if (id === "skylens") return (
    <div className="project-visual weather-visual" aria-hidden="true">
      <div className="preview-window weather-window">
        <div className="preview-top">
          <div className="window-dots">
            <i />
            <i />
            <i />
          </div>
          <span>Skylens</span>
        </div>
        <div className="weather-preview-body">
          <div className="weather-preview-top">
            <div>
              <span>Current conditions</span>
              <h4>Kolkata</h4>
              <small>West Bengal, India</small>
            </div>
            <div className="weather-symbol">☀</div>
          </div>
          <div className="weather-reading">
            <b>26°</b>
            <span>Partly cloudy</span>
          </div>
          <div className="preview-days">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => (
              <div key={day}>
                <span>{day}</span>
                <b>{i % 2 ? "☁" : "☀"}</b>
                <strong>
                  {[27, 25, 26, 28, 27][i]}
                  °
                </strong>
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="preview-label">Interface illustration</span>
    </div>
  );
  return (
    <div className={"project-visual code-visual " + id} aria-hidden="true">
      <div className="preview-window code-window">
        <div className="preview-top">
          <div className="window-dots">
            <i />
            <i />
            <i />
          </div>
          <span>{id === "dsa" ? "Array.java" : "index.html"}</span>
        </div>
        <pre>
          {id === "dsa"
            ? "// Data structures & algorithms\n" +
              "int[] arr = {3, 1, 4, 2};\n" +
              "for (int value : arr) {\n" +
              "    System.out.println(value);\n" +
              "}"
            : "<!-- Web development practice -->\n" +
              "<main>\n" +
              "  <h1>Hello, web!</h1>\n" +
              "  <p>Learning by building.</p>\n" +
              "</main>"}
        </pre>
      </div>
      <span className="preview-label">Code illustration</span>
    </div>
  );
}

function Tags({ items }) {
  return (
    <ul className="tags" aria-label="Technologies and topics">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card panel">
      <Preview id={project.id} />
      <div className="project-body">
        <p className="card-kicker">{project.subtitle}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <Tags items={project.technologies} />
        <details className="project-details">
          <summary>Key features <Icon name="chevron" /></summary>
          <ul>
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </details>
        <div className="project-actions">
          {project.demo && (
            <a className="button button-primary button-mini" href={project.demo}>
              {"Live demo "}
              <Icon name="arrow" size={17} />
            </a>
          )}
          <a className="button button-outline button-mini" href={project.url}>
            <Icon name="github" size={17} />
            {" Source code "}
            <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All projects");
  return (
    <section id="projects" className="section wrap">
      <SectionTitle
        kicker="Portfolio"
        title={(
          <>Selected <span>projects.</span></>
        )}
        description="Practical applications and foundational repositories documenting my development journey."
      >
        <a className="text-link" href={github + "?tab=repositories"}>
          {"View all repositories "}
          <Icon name="arrow" />
        </a>
      </SectionTitle>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            type="button"
            aria-pressed={item === filter}
            onClick={() => setFilter(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="project-grid" aria-live="polite">
        {filterProjects(filter).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section wrap">
      <SectionTitle
        kicker="Technical toolkit"
        title={(
          <>Skills &amp; <span>technologies.</span></>
        )}
        description="The languages, frameworks, fundamentals and tools I use or am actively learning."
      />
      <div className="skills-grid">
        {skills.map((group) => (
          <article className="skill-card panel" key={group.title}>
            <div className="skill-head">
              <span className="icon-tile"><Icon name={group.icon} size={23} /></span>
              <h3>{group.title}</h3>
            </div>
            <Tags items={group.items} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section wrap">
      <SectionTitle
        kicker="Academic journey"
        title={(
          <>Education <span>timeline.</span></>
        )}
        description="My academic background, from school education to engineering."
      />
      <div className="timeline">
        {education.map((entry, i) => (
          <article className="timeline-entry" key={entry.period}>
            <div className="time-side">
              <span>{entry.period}</span>
              <i aria-hidden="true" />
            </div>
            <div className="education-card panel">
              <div className="education-main">
                <p className="card-kicker">{entry.level}</p>
                <h3>{entry.institution}</h3>
                <p>{entry.detail}</p>
                <span className="small-muted"><Icon name="pin" size={14} />{entry.location}</span>
              </div>
              <div className="education-score">
                <strong>{entry.metric}</strong>
                <span>{entry.metricLabel}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CertificateViewer({ certificate, onClose }) {
  const dialog = useRef(null);
  const imagePath = "./certificates/" + certificate.id + ".jpg";
  const pdfPath = "./certificates/" + certificate.id + ".pdf";

  useEffect(() => {
    if (dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, []);

  return (
    <dialog
      className="certificate-dialog"
      ref={dialog}
      aria-labelledby="certificate-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}
    >
      <div className="certificate-viewer-header">
        <h2 id="certificate-dialog-title">{certificate.title}</h2>
        <button
          type="button"
          className="icon-button certificate-close"
          aria-label="Close certificate"
          onClick={() => dialog.current.close()}
        >
          <Icon name="close" />
        </button>
      </div>
      <img
        className="certificate-image"
        src={imagePath}
        alt={"Original Oracle certificate for " + certificate.title + ", issued to Bittu Kumar"}
        width="1600"
        height="1236"
      />
      <div className="certificate-viewer-footer">
        <a className="button button-outline" href={pdfPath} target="_blank" rel="noopener noreferrer">
          <Icon name="book" size={18} />
          Open PDF
        </a>
      </div>
    </dialog>
  );
}

function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  return (
    <section id="certifications" className="section wrap">
      <SectionTitle
        kicker="Professional credentials"
        title={(
          <>Oracle <span>certifications.</span></>
        )}
        description="Oracle AI credentials earned in October 2025."
      />
      <div className="cert-grid">
        {certifications.map((cert) => (
          <article className={"cert-card panel " + cert.color} key={cert.id}>
            <div className="cert-top">
              <span className="oracle-name">ORACLE</span>
              <span className="cert-tier">{cert.tier}</span>
            </div>
            <div className="cert-icon">
              <Icon name="award" size={36} />
            </div>
            <h3>{cert.title}</h3>
            <p className="cert-date">
              {"Issued "}
              {cert.issued}
              {cert.validity && (
                <span>{cert.validity}</span>
              )}
            </p>
            <Tags items={cert.topics} />
            <div className="certificate-actions">
              <button
                type="button"
                className="button button-outline"
                aria-label={"View certificate: " + cert.title}
                onClick={() => setSelectedCertificate(cert)}
              >
                View Certificate
              </button>
            </div>
          </article>
        ))}
      </div>
      {selectedCertificate && (
        <CertificateViewer
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}
      <div className="workshop-panel panel">
        <span className="icon-tile"><Icon name="book" size={26} /></span>
        <div>
          <p className="card-kicker">Professional development</p>
          <h3>From Data to Decisions: A Machine Learning Workshop</h3>
          <p>Computer Society of India (CSI), HIT Students’ Branch · 14–16 February 2025</p>
          <p className="small-muted">Machine learning fundamentals, data analysis and preprocessing.</p>
          <div className="workshop-divider" />
          <h4>Career Guidance Webinar</h4>
          <p>Skill Dunia Edutech × E-Cell IIT Hyderabad · 1 February 2025</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setCopyError(false);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError(true);
    }
  };
  return (
    <section id="contact" className="section wrap">
      <div className="contact-panel panel">
        <div className="contact-left">
          <p className="eyebrow"><span />Get in touch</p>
          <h2>Let's build<br /><span>something great.</span></h2>
          <p>
            Interested in internships, learning opportunities and collaboration in software development
            and AI/ML. Reach out directly through any of the channels here.
          </p>
          <a className="button button-primary" href={"mailto:" + contact.email}>
            {"Say hello "}
            <Icon name="arrow" />
          </a>
        </div>
        <div className="contact-right">
          <div className="contact-item">
            <span className="icon-tile"><Icon name="mail" /></span>
            <div>
              <span>Email</span>
              <a href={"mailto:" + contact.email}>{contact.email}</a>
            </div>
            <button
              className="icon-button copy-button"
              type="button"
              aria-label="Copy email address"
              title="Copy email"
              onClick={copy}
            >
              <Icon name={copied ? "check" : "copy"} size={17} />
            </button>
          </div>
          <div className="sr-status" aria-live="polite">
            {copied
              ? "Email copied to clipboard."
              : copyError
                ? "Could not copy automatically. You can select the address."
                : ""}
          </div>
          <a className="contact-item" href={"tel:" + contact.telephone}>
            <span className="icon-tile"><Icon name="phone" /></span>
            <div>
              <span>Phone</span>
              <strong>{contact.phone}</strong>
            </div>
            <Icon name="arrow" />
          </a>
          <a className="contact-item" href={contact.linkedin}>
            <span className="icon-tile"><Icon name="linkedin" /></span>
            <div>
              <span>LinkedIn</span>
              <strong>Bittu Kumar</strong>
            </div>
            <Icon name="arrow" />
          </a>
          <a className="contact-item" href={github}>
            <span className="icon-tile"><Icon name="github" /></span>
            <div>
              <span>GitHub</span>
              <strong>Bittu-kumar-729</strong>
            </div>
            <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}

// Read the last selected theme, falling back to dark when storage is unavailable.
function initialTheme() {
  try {
    const saved = localStorage.getItem("portfolio-pro-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {}
  return "dark";
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#080e1c" : "#f5f7fb"
    );
    try {
      localStorage.setItem("portfolio-pro-theme", theme);
    } catch {}
  }, [theme]);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header theme={theme} onToggle={() => setTheme((t) => t === "dark" ? "light" : "dark")} />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <div>
            <a className="brand" href="#home">
              <span className="brand-logo">BK<span>.</span></span>
              <span>Bittu Kumar</span>
            </a>
            <p>© {new Date().getFullYear()} Bittu Kumar</p>
          </div>
          <div className="footer-links">
            <a href={github}>GitHub</a>
            <a href={contact.linkedin}>LinkedIn</a>
            <a href="./resume.pdf" target="_blank" rel="noopener noreferrer">View Résumé</a>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
