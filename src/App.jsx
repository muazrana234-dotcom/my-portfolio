import { useState } from 'react'
import './App.css'

const skills = [
  { name: 'HTML', type: 'Markup', mark: '5' },
  { name: 'CSS', type: 'Styling', mark: '3' },
  { name: 'JavaScript', type: 'Language', mark: 'JS' },
  { name: 'React', type: 'Framework', mark: 'R' },
  { name: 'Node.js', type: 'Basic backend', mark: 'N' },
  { name: 'MongoDB', type: 'Basic database', mark: 'M' },
]

const whatsappNumber = '923474063485'

function ArrowIcon({ diagonal = false }) {
  return <span aria-hidden="true" className={`arrow ${diagonal ? 'arrow-diagonal' : ''}`}>↗</span>
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)}>MUAZ<span>.</span></a>
        <button
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>
        <div id="primary-navigation" className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{link}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Hire me <ArrowIcon /></a>
        </div>
      </nav>
    </header>
  )
}

function HeroVisual() {
  return (
    <div className="hero-art" aria-label="Abstract developer illustration" role="img">
      <div className="art-glow" />
      <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
      <div className="art-core"><span>MUAZ</span><i>FRONTEND<br />DEVELOPER</i></div>
      <span className="float-tag tag-react">&lt;React /&gt;</span>
      <span className="float-tag tag-css">{ '{ CSS }' }</span>
      <span className="float-tag tag-js">JS</span>
      <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✳</span>
      <span className="art-caption">CRAFTING FOR THE WEB <b>✦</b></span>
    </div>
  )
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero section-pad" id="home">
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="availability"><span /> AVAILABLE FOR OPPORTUNITIES</div>
              <p className="hero-kicker">Hey, I’m Muaz — a <span>Frontend Developer</span></p>
              <h1>I Build Digital<br /><em>Experiences</em><br />That Matter<span className="period">.</span></h1>
              <p className="hero-description">I create modern, responsive websites that help businesses show up beautifully and make a lasting impression.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">View my work <ArrowIcon /></a>
                <a className="button button-quiet" href="#contact">Contact me <span aria-hidden="true">↓</span></a>
              </div>
              <div className="hero-footnote"><span>01 / 05</span><span className="footnote-line" /><span>SCROLL TO EXPLORE</span></div>
            </div>
            <HeroVisual />
          </div>
          <div className="hero-bottom container"><span>DESIGN MINDED. CODE DRIVEN.</span><span className="hero-bottom-line" /><span>BASED IN PAKISTAN <b>↗</b></span></div>
        </section>

        <section className="about section-pad" id="about">
          <div className="container about-layout">
            <div className="about-index"><span>01 — ABOUT</span><div className="index-mark">M<span>.</span></div></div>
            <div className="about-content">
              <SectionHeading eyebrow="A LITTLE INTRODUCTION" title={<>Thoughtful websites.<br /><em>Real-world impact.</em></>} />
              <div className="about-text"><p>I’m Muaz, a frontend developer who enjoys turning ideas into clear, engaging digital experiences. I care about the details that make a website feel intuitive, polished, and easy to use.</p><p>I’m especially interested in creating websites for businesses — helping them tell their story, connect with customers, and grow online. I work primarily with React and the core web technologies, with a growing foundation in backend development.</p></div>
              <a className="text-link" href="#skills">A bit about how I work <ArrowIcon /></a>
            </div>
          </div>
        </section>

        <section className="skills section-pad" id="skills">
          <div className="container">
            <SectionHeading eyebrow="02 — MY TOOLKIT" title={<>Skills I bring<br /><em>to the table.</em></>}>
              A focused toolkit for building responsive, dependable experiences from the ground up.
            </SectionHeading>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <article className="skill-card" key={skill.name}>
                  <div className="skill-top"><span className="skill-number">0{index + 1}</span><span className="skill-type">{skill.type}</span></div>
                  <span className={`skill-mark mark-${index}`} aria-hidden="true">{skill.mark}</span>
                  <h3>{skill.name}</h3><span className="skill-spark" aria-hidden="true">✳</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="container">
            <div className="projects-heading">
              <SectionHeading eyebrow="03 — SELECTED WORK" title={<>One project.<br /><em>Made with care.</em></>}>
                A look at a recent build, designed to bring a local dining experience online.
              </SectionHeading>
              <span className="project-count">01 <i>PROJECT</i></span>
            </div>
            <article className="project-card">
              <a className="project-preview" href="https://bella-cucina-deployment.vercel.app/" target="_blank" rel="noreferrer" aria-label="Open Bella Cucina live website">
                <div className="preview-window"><div className="preview-top"><span>● ● ●</span><span>bellacucina.it</span><span>↗</span></div><div className="preview-content"><div className="preview-brand">bella<span>cucina</span><i>RISTORANTE · ITALIANO</i></div><div className="preview-headline">A taste of<br /><em>Italy.</em></div><div className="preview-rule" /><span className="preview-note">GOOD FOOD. GOOD COMPANY.</span><span className="preview-seal">BUON<br />APPETITO</span></div></div>
                <span className="preview-open">OPEN LIVE SITE <ArrowIcon /></span>
              </a>
              <div className="project-details">
                <div className="project-meta"><span>RESTAURANT WEBSITE</span><span>2025</span></div>
                <h3>Bella Cucina<span>.</span></h3>
                <p>A modern, responsive Italian restaurant website built to bring the warmth and character of Bella Cucina to the web.</p>
                <div className="tech-list"><span>React</span><span>JavaScript</span><span>CSS</span></div>
                <div className="project-links"><a className="button button-primary" href="https://bella-cucina-deployment.vercel.app/" target="_blank" rel="noreferrer">Live demo <ArrowIcon /></a><a className="button button-outline" href="https://github.com/muazrana234-dotcom/bella-cucina" target="_blank" rel="noreferrer">Source code <ArrowIcon diagonal /></a></div>
              </div>
            </article>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy"><span className="eyebrow">04 — LET’S CONNECT</span><h2>Have a good one<br />in <em>mind?</em></h2><p>I’m always up for talking through a thoughtful project or a new opportunity. Let’s make something useful together.</p><div className="contact-actions"><span className="email-placeholder"><span>Email</span><span>muaz.rana234@gmail.com</span></span><a className="whatsapp-button" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.5-4.9a8.4 8.4 0 1 1 16-3.9Z" /><path d="M8.2 7.8c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.5c.1.2 1.8 2.9 4.4 3.9 2.2.9 2.7.7 3.2.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.2-1.2s-.2-.2-.5-.4l-1.7-.8c-.2-.1-.4-.1-.6.2s-.7.8-.9 1c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.5l.4-.5.3-.4c.1-.2 0-.4 0-.5l-.7-1.7Z" /></svg><span>Chat on WhatsApp</span><ArrowIcon /></a></div><a className="contact-cta" href="https://github.com/muazrana234-dotcom" target="_blank" rel="noreferrer">Find me on GitHub <ArrowIcon /></a></div>
            <div className="contact-side"><span className="contact-label">ELSEWHERE ON THE WEB</span><a className="social-link" href="https://github.com/muazrana234-dotcom" target="_blank" rel="noreferrer"><span>GitHub</span><span>@muazrana234-dotcom</span><ArrowIcon /></a><div className="social-placeholder"><span>LinkedIn</span><span>LINK COMING SOON</span><span>—</span></div><p className="contact-note">More ways to connect will be added here.</p></div>
          </div>
          <div className="contact-decoration" aria-hidden="true">LET’S BUILD SOMETHING <span>✳</span></div>
        </section>
      </main>
      <footer className="footer"><div className="container footer-inner"><a className="wordmark" href="#home">MUAZ<span>.</span></a><span>Frontend Developer · Building for the web</span><span>© {new Date().getFullYear()} Muaz. All rights reserved.</span><a className="back-top" href="#home" aria-label="Back to top">↑</a></div></footer>
    </>
  )
}

export default App
