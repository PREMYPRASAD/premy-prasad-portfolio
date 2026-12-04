import React, { useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Cloud,
  Menu,
  X,
  Check,
  Copy,
  Terminal,
  Shield,
  Layers,
  GitBranch,
} from 'lucide-react';
import {
  profile,
  highlights,
  skillGroups,
  experience,
  projects,
  education,
  pipelineSteps,
} from './data/profile';

const FILTER_TABS = [
  { id: 'all', label: 'All Skills' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'devops', label: 'DevOps & Cloud' },
  { id: 'cyber', label: 'Cybersecurity' },
  { id: 'data', label: 'Databases & Data' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const visibleSkills =
    activeFilter === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeFilter);

  const handleCopy = (value, field) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <div className="app-shell">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-orb bg-orb-cyan" aria-hidden="true" />
      <div className="bg-orb bg-orb-indigo" aria-hidden="true" />

      {/* Navbar */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-code">&lt;PP/&gt;</span>
            <span className="brand-text">{profile.name}</span>
          </a>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#architecture" onClick={() => setMenuOpen(false)}>CI/CD</a>
            <a href="#contact" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </nav>

          <button
            className="menu-btn"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="status-pill">
                <span className="pulse-dot" />
                Open to Full Stack &amp; DevOps Opportunities
              </div>

              <h1 className="hero-title">
                Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
              </h1>

              <p className="hero-subtitle">
                Full Stack Developer <span className="mono-accent">(MERN, PERN)</span> &amp; DevOps Engineer
              </p>

              <p className="hero-description">{profile.summary}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  <Layers size={17} /> View Projects
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                  <Github size={17} /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
                  <Linkedin size={17} /> LinkedIn
                </a>
              </div>

              <div className="hero-meta">
                <span><MapPin size={15} /> {profile.location}</span>
                <span><Cloud size={15} /> Deployed on GCP Cloud Run via Terraform &amp; GitHub Actions</span>
              </div>
            </div>

            <div className="terminal-card">
              <div className="terminal-bar">
                <div className="terminal-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <span className="terminal-label">
                  <Terminal size={13} /> premy@gcp-cloudrun ~ profile.yaml
                </span>
              </div>
              <pre className="terminal-code">
                <code>
                  <span className="tk-key">engineer:</span> <span className="tk-str">&quot;Premy Prasad&quot;</span>{'\n'}
                  <span className="tk-key">experience:</span> <span className="tk-str">&quot;3.5+ years&quot;</span>{'\n'}
                  <span className="tk-key">focus:</span> <span className="tk-str">&quot;Cybersecurity R&amp;D &amp; DevOps&quot;</span>{'\n'}
                  <span className="tk-key">stack:</span>{'\n'}
                  {'  '}<span className="tk-key">frontend:</span> [<span className="tk-str">&quot;React.js&quot;</span>, <span className="tk-str">&quot;ES6+&quot;</span>]{'\n'}
                  {'  '}<span className="tk-key">backend:</span>  [<span className="tk-str">&quot;Node.js&quot;</span>, <span className="tk-str">&quot;Fastify&quot;</span>, <span className="tk-str">&quot;Express&quot;</span>]{'\n'}
                  {'  '}<span className="tk-key">databases:</span>[<span className="tk-str">&quot;PostgreSQL&quot;</span>, <span className="tk-str">&quot;MongoDB&quot;</span>, <span className="tk-str">&quot;Redis&quot;</span>, <span className="tk-str">&quot;ES&quot;</span>]{'\n'}
                  {'  '}<span className="tk-key">devops:</span>   [<span className="tk-str">&quot;Docker&quot;</span>, <span className="tk-str">&quot;K8s&quot;</span>, <span className="tk-str">&quot;Terraform&quot;</span>, <span className="tk-str">&quot;GCP&quot;</span>]{'\n'}
                  {'  '}<span className="tk-key">data:</span>     [<span className="tk-str">&quot;Python&quot;</span>, <span className="tk-str">&quot;Pandas&quot;</span>, <span className="tk-str">&quot;NumPy&quot;</span>, <span className="tk-str">&quot;Power BI&quot;</span>]{'\n'}
                  <span className="tk-key">pipeline:</span> <span className="tk-ok">&quot;PASSING · CLOUD_RUN_LIVE&quot;</span>
                </code>
              </pre>
            </div>
          </div>
        </section>

        {/* Overview Highlights */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Overview</span>
              <h2>Building Secure, Scalable Software &amp; Cloud Pipelines</h2>
            </div>
            <div className="stats-grid">
              {highlights.map((item) => (
                <div key={item.label} className="stat-card">
                  <div className="stat-value">{item.value}</div>
                  <div className="stat-label">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="section" id="skills">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Capabilities</span>
              <h2>Technical Skills</h2>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter skills">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  className={`filter-pill ${activeFilter === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="skills-grid">
              {visibleSkills.map((group) => (
                <div key={group.id} className="glass-card">
                  <h3 className="card-heading">{group.title}</h3>
                  <div className="tag-list">
                    {group.items.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="section" id="experience">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Career Journey</span>
              <h2>Employment History</h2>
            </div>

            <div className="timeline">
              {experience.map((job) => (
                <article key={`${job.role}-${job.period}`} className="timeline-item">
                  <div className="timeline-dot" />
                  <div className="glass-card timeline-card">
                    <div className="timeline-top">
                      <div>
                        <h3 className="card-heading">{job.role}</h3>
                        <p className="muted-sub">
                          {job.company} &middot; {job.location}
                        </p>
                      </div>
                      <span className="date-pill">{job.period}</span>
                    </div>
                    <ul className="bullet-list">
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="section" id="projects">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Featured Work</span>
              <h2>Projects &amp; Contributions</h2>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article key={project.title} className="glass-card project-card">
                  <span className="project-badge">
                    <Shield size={13} /> {project.badge}
                  </span>
                  <h3 className="card-heading">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      View on GitHub <ExternalLink size={14} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DevOps Architecture Showcase */}
        <section className="section" id="architecture">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">DevOps In Action</span>
              <h2>Automated GCP CI/CD &amp; Terraform Architecture</h2>
            </div>

            <div className="pipeline-grid">
              {pipelineSteps.map((item) => (
                <div key={item.step} className="glass-card pipeline-card">
                  <div className="pipeline-step">
                    <GitBranch size={15} /> STEP {item.step}
                  </div>
                  <h3 className="card-heading">{item.title}</h3>
                  <p className="project-desc">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="section" id="education">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Credentials</span>
              <h2>Education &amp; Certifications</h2>
            </div>
            <div className="edu-grid">
              {education.map((item) => (
                <div key={item.degree} className="glass-card">
                  <span className="date-pill">{item.period}</span>
                  <h3 className="card-heading edu-title">{item.degree}</h3>
                  <p className="muted-sub">{item.institution}</p>
                  <p className="edu-meta">{item.meta}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section" id="contact">
          <div className="container">
            <div className="contact-panel">
              <span className="eyebrow">Contact</span>
              <h2>Let&apos;s Connect</h2>
              <p className="contact-sub">
                Looking for a Full Stack Developer (MERN/PERN) or DevOps Engineer? Reach out directly.
              </p>

              <div className="contact-grid">
                <div className="contact-card">
                  <div className="contact-top">
                    <Mail size={18} />
                    <span>Email</span>
                  </div>
                  <a href={`mailto:${profile.email}`} className="contact-val">
                    {profile.email}
                  </a>
                  <button
                    className="copy-btn"
                    onClick={() => handleCopy(profile.email, 'email')}
                  >
                    {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                    {copiedField === 'email' ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="contact-card">
                  <div className="contact-top">
                    <Phone size={18} />
                    <span>Phone</span>
                  </div>
                  <a href={`tel:+91${profile.phones[0]}`} className="contact-val">
                    +91 {profile.phones[0]} / {profile.phones[1]}
                  </a>
                  <button
                    className="copy-btn"
                    onClick={() => handleCopy(profile.phones[0], 'phone')}
                  >
                    {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                    {copiedField === 'phone' ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-card link-card"
                >
                  <div className="contact-top">
                    <Linkedin size={18} />
                    <span>LinkedIn</span>
                  </div>
                  <span className="contact-val">in/premy-prasad-95ab7696</span>
                  <span className="contact-hint">Open Profile &rarr;</span>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-card link-card"
                >
                  <div className="contact-top">
                    <Github size={18} />
                    <span>GitHub</span>
                  </div>
                  <span className="contact-val">github.com/PREMYPRASAD</span>
                  <span className="contact-hint">Explore Repos &rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>&copy; {new Date().getFullYear()} {profile.name} &middot; React + Docker + Terraform + GCP Cloud Run</p>
          <p>Languages: {profile.languages.join(' · ')}</p>
        </div>
      </footer>
    </div>
  );
}
