import { useState } from 'react'
import bellaPreview from '../Bella-cucina.png'
import luxePreview from '../Luxe-studio.png'
import urbanPreview from '../Urban-cart.png'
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
    image: bellaPreview,
    number: '01',
  },
  {
    name: 'Luxe Studio',
    category: 'Salon & Beauty Website',
    description: 'A premium salon website featuring services, pricing, team members, a gallery, appointment booking, and responsive design.',
    liveUrl: 'https://luxe-studio-phi.vercel.app/',
    githubUrl: 'https://github.com/muazrana234-dotcom/Luxe-studio',
    preview: 'luxe',
    image: luxePreview,
    number: '02',
  },
  {
    name: 'Urban Cart',
    category: 'E-commerce Website',
    description: 'A modern e-commerce website featuring product categories, listings, search, filters, a shopping cart, quantity management, and checkout.',
    liveUrl: 'https://urban-cart-bddx.vercel.app/',
    githubUrl: 'https://github.com/muazrana234-dotcom/urban-cart',
    preview: 'urban',
    image: urbanPreview,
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
  const links = [['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']]

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)} aria-label="Muaz, home">Muaz<span>.</span></a>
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
  return (
    <div className={`project-preview preview-${project.preview}`}>
      <img src={project.image} alt={`${project.name} website screenshot`} loading="lazy" />
      <span className="preview-caption">PROJECT {project.number} <span>·</span> LIVE SITE</span>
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
          <a className="button button-dark" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live website <Arrow /></a>
          <a className="button button-dark" href={project.githubUrl} target="_blank" rel="noopener noreferrer">Source code <Arrow diagonal /></a>
        </div>
      </div>
    </article>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', senderEmail: '', subject: '', message: '' })

  function handleSubmit(event) {
    event.preventDefault()
    const message = [
      'Hello Muaz, I have a project inquiry.',
      '',
      `Name: ${form.name}`,
      `Email: ${form.senderEmail}`,
      `Subject: ${form.subject}`,
      '',
      'Project details:',
      form.message,
    ].join('\n')
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-heading"><h3>Tell me about your project</h3><p>Share a few details and I’ll get back to you on WhatsApp.</p></div>
      <label>Name<input name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={update} required /></label>
      <label>Email<input name="senderEmail" type="email" autoComplete="email" placeholder="you@example.com" value={form.senderEmail} onChange={update} required /></label>
      <label className="form-full">Subject<input name="subject" placeholder="What would you like to build?" value={form.subject} onChange={update} required /></label>
      <label className="form-full">Message<textarea name="message" rows="4" placeholder="A little about your goals, timeline, or requirements..." value={form.message} onChange={update} required /></label>
      <button className="button button-dark form-full" type="submit">Send via WhatsApp <Arrow /></button>
      <p className="form-note">WhatsApp opens with your message ready to send.</p>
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
              <p className="hero-kicker"><span className="kicker-mark" /> Hello, I’m Muaz — a <span>Frontend Developer</span></p>
              <h1>I Build Digital<br /><em>Experiences</em><br />That Matter<span className="period">.</span></h1>
              <p className="hero-description">I design and develop responsive, user-friendly websites that help businesses establish a strong online presence and deliver better digital experiences.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#projects">View my work <Arrow /></a>
                <a className="button button-text" href="#contact">Let’s talk <span aria-hidden="true">↓</span></a>
              </div>
              <div className="hero-meta"><span>01 / 05</span><span className="hero-meta-rule" /><span>SCROLL TO EXPLORE</span></div>
            </div>
            <div className="hero-visual" aria-label="Abstract frontend development illustration" role="img">
              <div className="hero-art">
                <div className="art-glow" />
                <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
                <div className="art-core"><span>MUAZ</span><i>FRONTEND<br />DEVELOPER</i></div>
                <span className="float-tag tag-react">&lt;React /&gt;</span>
                <span className="float-tag tag-css">{'{ CSS }'}</span>
                <span className="float-tag tag-js">JS</span>
                <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✳</span>
                <span className="art-caption">CRAFTING FOR THE WEB <b>✦</b></span>
              </div>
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
            </div>
          </div>
        </section>

        <section className="skills section-pad" id="skills">
          <div className="container">
            <SectionIntro number="02" label="MY TOOLKIT" title={<>Skills I bring<br /><em>to the table.</em></>}>
              A focused toolkit for building responsive, dependable experiences from the ground up.
            </SectionIntro>
            <div className="skills-grid">{skills.map((skill, index) => <article className="skill-card" key={skill}><div className="skill-top"><span>0{index + 1}</span><span>{['Markup', 'Styling', 'Language', 'Framework', 'Tooling', 'Backend'][index]}</span></div><span className="skill-mark" aria-hidden="true">{['5', '3', 'JS', 'R', 'V', 'N'][index]}</span><h3>{skill}</h3></article>)}</div>
          </div>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="container">
            <div className="projects-heading"><SectionIntro number="03" label="SELECTED WORK" title={<>A few things<br />I’ve <em>made.</em></>}><>Three projects, each shaped around a different kind of business and customer experience.</></SectionIntro><span className="project-total">03 <small>PROJECTS</small></span></div>
            <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.name} project={project} />)}</div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="container services-layout">
            <SectionIntro number="04" label="HOW I CAN HELP" title={<>Useful websites,<br /><em>built for people.</em></>}>
              From the first page structure to the finished responsive interface, I can help bring a web project to life.
            </SectionIntro>
            <div className="service-list">{services.map(([number, title, description]) => <article className="service-row" key={title}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><span className="service-arrow" aria-hidden="true">↗</span></article>)}</div>
          </div>
        </section>

        <section className="process section-pad">
          <div className="container">
            <SectionIntro number="05" label="THE PROCESS" title={<>Simple steps.<br /><em>Thoughtful work.</em></>} />
            <div className="process-grid">{processSteps.map(([number, title, description]) => <article className="process-step" key={number}><span className="process-number">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="container">
            <div className="contact-heading"><SectionIntro number="06" label="CONTACT" title={<>Have a project<br />in <em>mind?</em></>}><>Let’s discuss your ideas and build something great together.</></SectionIntro><div className="contact-direct"><span className="eyebrow">SAY HELLO</span><a href={`mailto:${email}`}>{email} <Arrow /></a><a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <Arrow /></a><a href="https://github.com/muazrana234-dotcom" target="_blank" rel="noopener noreferrer">GitHub profile <Arrow /></a></div></div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="footer"><div className="container footer-inner"><a className="wordmark" href="#home">Muaz<span>.</span></a><span>Frontend Developer</span><div className="footer-links"><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div><span className="copyright">© {currentYear} Muaz</span><a className="back-top" href="#home" aria-label="Back to top">↑</a></div></footer>
    </>
  )
}

export default App
