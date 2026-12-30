import { useState } from 'react'
import './App.css'

const email = 'muaz.rana234@gmail.com'
const whatsappNumber = '923474063485'
const currentYear = new Date().getFullYear()

const skills = ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Vite', 'Node.js']

const projects = [
  {
    name: 'Bella Cucina',
    category: 'Restaurant Website',
    description: 'A modern, responsive Italian restaurant website built to bring the warmth and character of Bella Cucina to the web.',
    liveUrl: 'https://bella-cucina-deployment.vercel.app/',
    githubUrl: 'https://github.com/muazrana234-dotcom/bella-cucina',
    preview: 'bella',
    number: '01',
  },
  {
    name: 'Luxe Studio',
    category: 'Salon & Beauty Website',
    description: 'A premium salon website featuring services, pricing, team members, a gallery, appointment booking, and responsive design.',
    liveUrl: 'https://luxe-studio-phi.vercel.app/',
    githubUrl: 'https://github.com/muazrana234-dotcom/Luxe-studio',
    preview: 'luxe',
    number: '02',
  },
  {
    name: 'Urban Cart',
    category: 'E-commerce Website',
    description: 'A modern e-commerce website featuring product categories, listings, search, filters, a shopping cart, quantity management, and checkout.',
    liveUrl: 'https://urban-cart-bddx.vercel.app/',
    githubUrl: 'https://github.com/muazrana234-dotcom/urban-cart',
    preview: 'urban',
    number: '03',
  },
]

const services = [
  ['01', 'Responsive websites', 'Thoughtful layouts that work smoothly across phones, tablets, and desktops.'],
  ['02', 'React development', 'Reusable frontend experiences built with React and modern web tools.'],
  ['03', 'Business websites', 'Clear, welcoming websites that help businesses present what they do.'],
  ['04', 'E-commerce websites', 'Storefront interfaces with considered browsing and shopping flows.'],
  ['05', 'UI implementation', 'Careful translation of a visual direction into a working interface.'],
]

const processSteps = [
  ['01', 'Discover', "Understand your business, audience, and what the website needs to do."],
  ['02', 'Design', 'Shape the page structure and user experience around those needs.'],
  ['03', 'Develop', 'Build a responsive interface with clean, maintainable code.'],
  ['04', 'Launch', 'Test the details, optimize the experience, and deploy the finished site.'],
]

function Arrow({ diagonal = false }) {
  return <span className={`arrow${diagonal ? ' arrow-diagonal' : ''}`} aria-hidden="true">↗</span>
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['Home', '#home'], ['About', '#about'], ['Projects', '#projects'], ['Contact', '#contact']]

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)} aria-label="Muaz, home">muaz<span>.</span></a>
        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>
        <div id="primary-navigation" className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}>
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <Arrow /></a>
        </div>
      </nav>
    </header>
  )
}

function SectionIntro({ number, label, title, children }) {
  return (
    <div className="section-intro">
      <span className="eyebrow"><span>{number}</span>{label}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

function ProjectPreview({ project }) {
  const copy = {
    bella: { brand: <>bella<span>cucina</span></>, tag: 'RISTORANTE · ITALIANO', title: <>A taste of<br /><em>Italy.</em></>, note: 'GOOD FOOD. GOOD COMPANY.', stamp: 'BUON\nAPPETITO' },
    luxe: { brand: <>LUXE <span>STUDIO</span></>, tag: 'BEAUTY · WELLNESS · YOU', title: <>Your moment<br /><em>to glow.</em></>, note: 'A LITTLE LUXURY, EVERY DAY', stamp: 'BOOK\nYOUR VISIT' },
    urban: { brand: <>urban<span>cart</span></>, tag: 'THOUGHTFUL FINDS FOR EVERY DAY', title: <>Find your<br /><em>everyday.</em></>, note: 'CURATED GOODS · EASY CHECKOUT', stamp: 'SHOP\nTHE EDIT' },
  }[project.preview]

  return (
    <div className={`project-preview preview-${project.preview}`} aria-label={`Illustrated preview artwork for ${project.name}`}>
      <div className="preview-browser">
        <div className="browser-bar"><span className="browser-dots"><i /><i /><i /></span><span>{project.name.toLowerCase().replaceAll(' ', '')}.com</span><span className="browser-symbol">↗</span></div>
        <div className="preview-page">
          <div className="preview-brand">{copy.brand}<small>{copy.tag}</small></div>
          <div className="preview-title">{copy.title}</div>
          <div className="preview-rule" />
          <span className="preview-note">{copy.note}</span>
          <span className="preview-stamp">{copy.stamp.split('\n').map((line) => <span key={line}>{line}</span>)}</span>
        </div>
      </div>
      <span className="preview-caption">PROJECT {project.number} <span>·</span> WEBSITE CONCEPT</span>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card project-${project.preview}`}>
      <a className="project-image-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live website`}>
        <ProjectPreview project={project} />
      </a>
      <div className="project-details">
        <div className="project-overline"><span>{project.category}</span><span>{project.number} / 03</span></div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-links">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live website <Arrow /></a>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">Source code <Arrow diagonal /></a>
        </div>
      </div>
    </article>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', senderEmail: '', subject: '', message: '' })

  function handleSubmit(event) {
    event.preventDefault()
    const body = `From: ${form.name} (${form.senderEmail})\n\n${form.message}`
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
  }

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>Name<input name="name" autoComplete="name" value={form.name} onChange={update} required /></label>
      <label>Email<input name="senderEmail" type="email" autoComplete="email" value={form.senderEmail} onChange={update} required /></label>
      <label className="form-full">Subject<input name="subject" value={form.subject} onChange={update} required /></label>
      <label className="form-full">Message<textarea name="message" rows="4" value={form.message} onChange={update} required /></label>
      <button className="button button-dark form-full" type="submit">Send message <Arrow /></button>
      <p className="form-note">This opens your email app with a draft addressed to Muaz.</p>
    </form>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero" id="home">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="hero-kicker"><span className="kicker-mark" /> Hello, I’m Muaz</p>
              <h1>Frontend developer building <em>modern digital experiences.</em></h1>
              <p className="hero-description">I design and develop responsive, user-friendly websites that help businesses establish a strong online presence and deliver better digital experiences.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#projects">View my work <Arrow /></a>
                <a className="button button-text" href="#contact">Let’s talk <span aria-hidden="true">↓</span></a>
              </div>
              <div className="hero-meta"><span>FRONTEND DEVELOPMENT</span><span>BASED IN PAKISTAN</span></div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="visual-frame"><div className="visual-label">A DIGITAL CRAFT</div><div className="visual-monogram">M<span>.</span></div><div className="visual-code"><span>const</span> idea = <b>“make it useful”</b><br /><span>return</span> <i>&lt;beautifulWeb /&gt;</i></div><div className="visual-bottom"><span>DESIGN MINDED</span><span>CODE DRIVEN</span></div></div>
              <span className="visual-index">01 — 04</span>
            </div>
          </div>
          <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><i /></a>
        </section>

        <section className="about section-pad" id="about">
          <div className="container about-layout">
            <SectionIntro number="01" label="ABOUT ME" title={<>Good work starts<br />with <em>good details.</em></>}>
              I’m Muaz, a frontend developer interested in building modern websites that feel clear, useful, and enjoyable to use.
            </SectionIntro>
            <div className="about-copy">
              <p>I like turning ideas into responsive digital experiences, from shaping a layout to bringing it to life in React. My focus is on thoughtful UI implementation, accessible interactions, and code that stays straightforward to maintain.</p>
              <p>Whether it’s a business website or an online store, I aim to make the experience feel natural for the people using it and polished for the people behind it.</p>
              <div className="skills-block" id="skills"><span className="eyebrow"><span>TOOLKIT</span></span><div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
            </div>
          </div>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="container">
            <div className="projects-heading"><SectionIntro number="02" label="SELECTED WORK" title={<>A few things<br />I’ve <em>made.</em></>}><>Three projects, each shaped around a different kind of business and customer experience.</></SectionIntro><span className="project-total">03 <small>PROJECTS</small></span></div>
            <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.name} project={project} />)}</div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="container services-layout">
            <SectionIntro number="03" label="HOW I CAN HELP" title={<>Useful websites,<br /><em>built for people.</em></>}>
              From the first page structure to the finished responsive interface, I can help bring a web project to life.
            </SectionIntro>
            <div className="service-list">{services.map(([number, title, description]) => <article className="service-row" key={title}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><span className="service-arrow" aria-hidden="true">↗</span></article>)}</div>
          </div>
        </section>

        <section className="process section-pad">
          <div className="container">
            <SectionIntro number="04" label="THE PROCESS" title={<>Simple steps.<br /><em>Thoughtful work.</em></>} />
            <div className="process-grid">{processSteps.map(([number, title, description]) => <article className="process-step" key={number}><span className="process-number">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="container">
            <div className="contact-heading"><SectionIntro number="05" label="CONTACT" title={<>Have a project<br />in <em>mind?</em></>}><>Let’s discuss your ideas and build something great together.</></SectionIntro><div className="contact-direct"><span className="eyebrow">SAY HELLO</span><a href={`mailto:${email}`}>{email} <Arrow /></a><a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <Arrow /></a><a href="https://github.com/muazrana234-dotcom" target="_blank" rel="noopener noreferrer">GitHub profile <Arrow /></a></div></div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="footer"><div className="container footer-inner"><a className="wordmark" href="#home">muaz<span>.</span></a><span>Frontend Developer</span><div className="footer-links"><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div><span className="copyright">© {currentYear} Muaz</span><a className="back-top" href="#home" aria-label="Back to top">↑</a></div></footer>
    </>
  )
}

export default App
