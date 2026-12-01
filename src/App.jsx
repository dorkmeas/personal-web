import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Github, MapPin, Send, Sparkles, Linkedin } from "lucide-react";
import Header from "./components/Header";
import SectionHeading from "./components/SectionHeading";
import ProjectCard from "./components/ProjectCard";
import GitHubPanel from "./components/GitHubPanel";
import { profile, projects, skillGroups } from "./data/profile";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const emailHref = profile.email ? `mailto:${profile.email}` : "https://github.com/DorkMeas";
  return (
    <>
      <Header theme={theme} toggleTheme={() => setTheme(value => value === "dark" ? "light" : "dark")}/>
      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse-dot"/> OPEN TO LEARNING & COLLABORATION</div>
            <p className="hero-kicker">HELLO, I'M {profile.name.toUpperCase()}</p>
            <h1>Engineering ideas<br/><span>into useful software.</span></h1>
            <p className="hero-description">{profile.bio}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17}/></a>
              <a className="button button-secondary" href={emailHref} target={profile.email ? undefined : "_blank"} rel="noreferrer">Get in touch <ArrowUpRight size={17}/></a>
            </div>
            <div className="hero-location"><MapPin size={15}/>{profile.location}<span className="location-divider"/> {profile.role}</div>
          </div>
          <div className="hero-visual" aria-label="Developer profile visual">
            <div className="visual-grid"/>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="visual-card">
              <div className="visual-card-top"><span className="window-dots"><i/><i/><i/></span><span>developer.profile</span><Code2 size={15}/></div>
              <div className="code-lines"><p><span className="code-purple">const</span> developer = {"{"}</p><p className="indent"><span className="code-blue">name</span>: <span className="code-green">'Dork Meas'</span>,</p><p className="indent"><span className="code-blue">focus</span>: [</p><p className="indent2"><span className="code-green">'Backend'</span>,</p><p className="indent2"><span className="code-green">'Software Engineering'</span></p><p className="indent">],</p><p className="indent"><span className="code-blue">location</span>: <span className="code-green">'Cambodia'</span></p><p>{"}"}</p></div>
              <div className="visual-card-bottom"><span><span className="status-dot"/> Available for collaboration</span><Sparkles size={16}/></div>
            </div>
            <div className="floating-chip chip-top"><span className="chip-icon">{"</>"}</span><span><b>Clean code</b><small>Maintainable by design</small></span></div>
            <div className="floating-chip chip-bottom"><span className="chip-icon chip-blue"><Code2 size={18}/></span><span><b>Always learning</b><small>Curiosity-driven engineering</small></span></div>
          </div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
        </section>

        <section className="intro-strip"><div className="section-shell intro-inner"><span>MY INTERESTS</span><p>Backend systems <i/> Full-stack development <i/> Databases <i/> Software architecture</p></div></section>

        <section className="section-shell content-section" id="about">
          <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="Curiosity first.<br/>Engineering always." description="A student, builder, and lifelong learner focused on understanding the foundations behind reliable software."/>
          <div className="about-grid">
            <div className="about-copy"><p className="lead-copy">I’m interested in more than making interfaces work. I want to understand the systems behind them — how data moves, how APIs are designed, how databases scale, and how software stays maintainable as it grows.</p><p>My journey combines university coursework, independent learning, and hands-on personal projects. I explore different technology ecosystems to build strong Computer Science foundations and develop practical engineering judgment.</p><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">More about my work <ArrowUpRight size={16}/></a></div>
            <div className="about-facts">
              <div className="fact-card"><span className="fact-label">CURRENT ROLE</span><strong>Computer Science Student</strong><small>Year 3 · Cambodia</small></div>
              <div className="fact-card"><span className="fact-label">PRIMARY INTEREST</span><strong>Backend Engineering</strong><small>Architecture · APIs · Databases</small></div>
              <div className="fact-card"><span className="fact-label">APPROACH</span><strong>Learn by building</strong><small>Experiment · Understand · Improve</small></div>
            </div>
          </div>
        </section>

        <section className="skills-section" id="skills"><div className="section-shell content-section">
          <SectionHeading number="02" eyebrow="TOOLS OF THE TRADE" title="Technologies I work with." description="A growing toolkit shaped by coursework, projects, and continuous exploration."/>
          <div className="skills-grid">{skillGroups.map((group, index) => <div className="skill-group" key={group.title}><div className="skill-group-head"><span>0{index + 1}</span><h3>{group.title}</h3></div><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
          <p className="skills-note">Skills represent technologies studied and explored through coursework and personal projects, not a claim of equal proficiency across every tool.</p>
        </div></section>

        <section className="section-shell content-section" id="projects">
          <SectionHeading number="03" eyebrow="SELECTED WORK" title="Ideas turned into projects." description="A selection of academic work, experiments, and products in progress. Project status is shown transparently."/>
          <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index}/>)}</div>
          <div className="projects-footer"><span>More experiments and source code live on GitHub.</span><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Browse all repositories <ArrowUpRight size={16}/></a></div>
        </section>

        <section className="github-section" id="github"><div className="section-shell content-section">
          <SectionHeading number="04" eyebrow="CODE IN THE OPEN" title="My GitHub workspace." description="Public profile information and recently updated repositories, loaded directly from the GitHub REST API."/>
          <GitHubPanel/>
        </div></section>

        <section className="section-shell content-section education-section" id="education">
          <SectionHeading number="05" eyebrow="EDUCATION" title="Learning is the foundation." description="Academic study and continuous technical learning shape the way I approach software development."/>
          <div className="education-list">{profile.education.map((item, index) => <div className="education-item" key={item.institution}><span className="education-year">0{index + 1}</span><div><h3>{item.institution}</h3><p>{item.program}</p><small>{item.detail}</small></div><span className="education-mark">↗</span></div>)}</div>
        </section>

        <section className="contact-section" id="contact"><div className="section-shell contact-inner">
          <div><span className="section-meta"><span>06</span><span>LET'S CONNECT</span></span><h2>Have an idea?<br/><span>Let's talk.</span></h2><p>I'm always interested in thoughtful conversations, learning opportunities, and collaborations that create useful things.</p></div>
          <div className="contact-actions"><a className="button button-light" href={emailHref} target={profile.email ? undefined : "_blank"} rel="noreferrer">{profile.email ? "Send me an email" : "Connect on GitHub"} <Send size={16}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={14}/></a></div>
        </div></section>
      </main>
      <footer className="site-footer"><div className="section-shell footer-inner"><a className="brand" href="#home"><span className="brand-mark">D</span><span>DORK MEAS<span className="brand-dot">.</span></span></a><span>Designed & built with care.</span><span>© {new Date().getFullYear()} Dork Meas</span></div></footer>
    </>
  );
}