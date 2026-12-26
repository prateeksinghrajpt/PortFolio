import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Code2, Github, Instagram, Linkedin, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import AdminDashboard from './Admin'
import Terminal from './Terminal'
import { API_BASE_URL } from './api'
import { certifications, dataScience, experience, leetcodeStats, outsideWork, profile, projects, skills, stats, type Category } from './data'

const sections = [['about', 'About'], ['projects', 'Projects'], ['experience', 'Experience'], ['data', 'Data Science'], ['skills', 'Skills'], ['contact', 'Contact']]
const filters: ('All' | Category)[] = ['All', 'Agentic AI', 'RAG & Data', 'Full Stack']

// Stays hidden if the screenshot is missing.
function ProfilePreview({ url, image }: { url: string; image: string }) {
  const [ready, setReady] = useState(false)
  return <a className={ready ? 'preview ready' : 'preview'} href={url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
    <img src={image} alt="" onLoad={() => setReady(true)} />
  </a>
}

const socials = [
  { label: 'GitHub', url: profile.github, Icon: Github, preview: '/github.png' },
  { label: 'LinkedIn', url: profile.linkedin, Icon: Linkedin, preview: '/linkedin.png' },
  { label: 'LeetCode', url: profile.leetcode, Icon: Code2, preview: '/leetcode-profile.png' },
  { label: 'Instagram', url: profile.instagram, Icon: Instagram, preview: '/instagram.png' },
]

type Theme = 'light' | 'dark'

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try { localStorage.setItem('theme', next) } catch { /* storage may be blocked */ }
    setTheme(next)
  }
  return { theme, toggle }
}

function useTypedRole() {
  const [state, setState] = useState({ index: 0, length: profile.roles[0].length, deleting: true })
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    if (still) return
    const role = profile.roles[state.index]
    const full = state.deleting && state.length === role.length
    const timer = setTimeout(() => setState(({ index, length, deleting }) => {
      if (deleting) return length > 0 ? { index, length: length - 1, deleting } : { index: (index + 1) % profile.roles.length, length: 0, deleting: false }
      return length < profile.roles[index].length ? { index, length: length + 1, deleting } : { index, length, deleting: true }
    }), full ? 1800 : state.deleting ? 40 : 80)
    return () => clearTimeout(timer)
  }, [state, still])
  return still ? profile.roles[0] : profile.roles[state.index].slice(0, state.length)
}

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.08 })
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

function Heading({ kicker, title, intro }: { kicker: string; title: string; intro: string }) {
  return <div className="heading reveal"><span className="section-kicker">{kicker}</span><h2>{title}</h2><p>{intro}</p></div>
}

function ContactForm() {
  const empty = { name: '', email: '', message: '' }
  const [form, setForm] = useState(empty)
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setState('sending'); setFeedback('')
    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(typeof data.detail === 'string' ? data.detail : 'Could not send your message. Please try again.')
      setState('success'); setFeedback('Message sent. Thanks for reaching out!'); setForm(empty)
    } catch (error) {
      setState('error'); setFeedback(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    }
  }

  return <form className="card contact-form" onSubmit={submit}>
    <label>Your name<input required minLength={2} maxLength={100} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
    <label>Email address<input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
    <label>Message<textarea required minLength={10} maxLength={3000} rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
    <button className="button primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending...' : 'Send message'} <ArrowRight size={16} /></button>
    {feedback && <p className={`feedback ${state}`} role="status">{feedback}</p>}
  </form>
}

function Portfolio() {
  const { theme, toggle } = useTheme()
  const role = useTypedRole()
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState<'All' | Category>('All')
  useReveal()

  return <>
    <header className="topbar">
      <a className="brand" href="#home"><span>PS</span>{profile.name}</a>
      <nav className={menuOpen ? 'nav open' : 'nav'}>{sections.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <div className="top-actions">
        <button className="icon-button" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button>
        <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
    </header>

    <main>
      <section className="hero wrap" id="home">
        <div>
          <p className="eyebrow"><span className="status-dot" /> Open to AI Engineering opportunities</p>
          <h1>Hi, I'm <span className="gradient-text">{profile.name}</span></h1>
          <p className="role" aria-label={profile.roles.join(', ')}><span aria-hidden="true">{role}<i className="caret" /></span></p>
          <p className="lede">{profile.summary}</p>
          <div className="actions">
            <a className="button primary" href="#projects">See my work <ArrowRight size={16} /></a>
            <a className="button" href="#contact"><Mail size={16} /> Get in touch</a>
          </div>
          <div className="socials">{socials.map(({ label, url, Icon, preview }) => <span key={label} className="social"><a href={url} target="_blank" rel="noreferrer"><Icon size={17} /> {label}</a>{preview && <ProfilePreview url={url} image={preview} />}</span>)}</div>
        </div>
        <figure className="portrait"><div className="portrait-ring"><img src={profile.photo} alt={profile.name} width={267} height={268} /></div><figcaption>{profile.location}</figcaption></figure>
      </section>

      <section className="stats wrap reveal">{stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</section>

      <section className="section wrap" id="about">
        <Heading kicker="ABOUT" title="One engineer, three hats" intro="I work from the data and the model through to the product around them." />
        <div className="grid three">
          <article className="card reveal"><h3>AI Engineer</h3><p>I design AI systems for production, not just demos, and take them from proof of concept to deployment. Currently doing this at CCTech.</p><ul><li>Architect agentic and multi-agent workflows with LangGraph, tool calling and MCP</li><li>Build hybrid RAG with reranking, and measure it with RAGAS and LangSmith instead of guessing</li><li>Design for failure with validation, retries, fallbacks and human approval</li></ul></article>
          <article className="card reveal"><h3>Data Scientist</h3><p>I start from the problem, choose the method to fit it and judge the result by evidence.</p><ul><li>Forecast time series by applying ARIMA, LSTM and Prophet</li><li>Uncover patterns with K-means clustering on eye-tracking data from 1,000+ driving scenarios</li><li>Engineer fraud-detection pipelines on streaming data with Kafka and Spark</li></ul></article>
          <article className="card reveal"><h3>Full Stack Developer</h3><p>I own features end to end, from data model and API contract to the interface and deployment.</p><ul><li>Design secure async REST APIs in FastAPI with authentication and role-based access control</li><li>Model data layers across PostgreSQL, Redis and DuckDB, using each where it fits</li><li>Ship React and TypeScript interfaces with Docker, Render and Vercel</li></ul></article>
        </div>
      </section>

      <section className="section wrap" id="projects">
        <Heading kicker="PROJECTS" title="Things I've built" intro="Open a case study to see the problem, the approach and the pipeline." />
        <div className="filters" role="group" aria-label="Filter projects">{filters.map((item) => <button key={item} className={item === filter ? 'active' : ''} aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <div className="grid two">{projects.map((project) => <article className="card project" key={project.title} hidden={filter !== 'All' && !project.categories.includes(filter)}>
          <span className="label">{project.categories.join(' / ')}</span>
          <h3>{project.title}</h3>
          <p>{project.tagline}</p>
          <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
          <details>
            <summary>Case study</summary>
            <p><b>Problem:</b> {project.problem}</p>
            <ul>{project.built.map((point) => <li key={point}>{point}</li>)}</ul>
            <ol className="flow">{project.flow.map((step) => <li key={step}>{step}</li>)}</ol>
          </details>
          <div className="links">
            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}
            {project.code && <a href={project.code} target="_blank" rel="noreferrer">Source code <Github size={15} /></a>}
          </div>
        </article>)}</div>
      </section>

      <section className="section wrap" id="experience">
        <Heading kicker="EXPERIENCE" title="Where I've worked" intro="Production AI at CCTech, built on machine learning and data science internships." />
        <div className="timeline">{experience.map((job) => <article className="card reveal" key={job.company}>
          <span className="label">{job.period}</span>
          <h3>{job.role} <span>@ {job.company}</span></h3>
          <p>{job.project}</p>
          <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </article>)}</div>
      </section>

      <section className="section wrap" id="data">
        <Heading kicker="DATA SCIENCE" title="From raw signals to decisions" intro="Modelling and analysis work alongside my AI engineering." />
        <div className="grid two">{dataScience.map((item) => <article className="card reveal" key={item.title}><h3>{item.title}</h3><p>{item.text}</p><div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
      </section>

      <section className="section wrap" id="skills">
        <Heading kicker="SKILLS" title="Toolkit" intro="What I use to design, build and ship." />
        <div className="grid three">{skills.map((group) => <article className="card reveal" key={group.title}><h3>{group.title}</h3><p>{group.about}</p><div className="tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="section wrap">
        <Heading kicker="BEYOND WORK" title="Practice and credentials" intro="Problem solving, education and certifications." />
        <div className="grid two">
          <article className="card leetcode reveal">
            <h3 className="logo-title"><img className="leetcode-logo" src="/leetcode.svg" alt="" width={30} height={30} /> LeetCode</h3>
            <p><strong>{leetcodeStats.total}</strong> problems solved <small>as of {leetcodeStats.updated}</small></p>
            {(['easy', 'medium', 'hard'] as const).map((level) => <div className={`bar ${level}`} key={level}><span>{level}</span><div><i style={{ width: `${leetcodeStats[level] / leetcodeStats.total * 100}%` }} /></div><b>{leetcodeStats[level]}</b></div>)}
            <div className="links"><a href={profile.leetcode} target="_blank" rel="noreferrer">View profile <ArrowUpRight size={15} /></a></div>
          </article>
          <article className="card reveal">
            <h3>Education</h3>
            <div className="school">
              <img src="/nit-surat.svg" alt="NIT Surat logo" width={64} height={62} />
              <p><b>B.Tech, National Institute of Technology, Surat</b><br />2021 - 2025 · CGPA 7.69/10</p>
            </div>
            <h3>Certifications</h3>
            <div className="links column">{certifications.map((cert) => <a key={cert.name} href={cert.url} target="_blank" rel="noreferrer">{cert.name} · {cert.issuer} <ArrowUpRight size={15} /></a>)}</div>
          </article>
        </div>
      </section>

      <section className="section wrap" id="outside">
        <Heading kicker="OUTSIDE WORK" title="Lift. Code. Repeat." intro="The same consistency I bring to engineering, practised in the gym." />
        <div className="grid three">{outsideWork.map((item) => <article className="card reveal" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        <div className="links"><a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram size={16} /> Follow on Instagram <ArrowUpRight size={15} /></a></div>
      </section>

      <section className="section wrap">
        <Heading kicker="TERMINAL" title="Prefer the command line?" intro="Explore the same portfolio by typing." />
        <div className="reveal"><Terminal onToggleTheme={toggle} /></div>
      </section>

      <section className="section wrap contact" id="contact">
        <div className="reveal">
          <span className="section-kicker">CONTACT</span>
          <h2>Let's build something <span className="gradient-text">useful.</span></h2>
          <p>Hiring for an AI role or have a problem worth solving? Send me a message.</p>
          <a className="email" href={`mailto:${profile.email}`}><Mail size={17} /> {profile.email}</a>
          <div className="socials">{socials.map(({ label, url, Icon }) => <a key={label} href={url} target="_blank" rel="noreferrer"><Icon size={17} /> {label}</a>)}</div>
        </div>
        <ContactForm />
      </section>
    </main>

    <footer className="footer wrap"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top ↑</a></footer>
  </>
}

export default function App() {
  return window.location.pathname === '/admin' ? <AdminDashboard /> : <Portfolio />
}
