import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Menu, X, Database, BrainCircuit, Code2, Workflow, Cloud, Layers3,
  ExternalLink, FileText, Sparkles
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Wiem Dadi",
  role: "Data Engineering & IA Student",
  location: "Sfax, Tunisia",
  email: "dadiwiem4@gmail.com",
  phone: "+216 29 867 486",
  github: "https://github.com/Wiem877",
  linkedin: "https://linkedin.com/in/dadi-wiem",
};

const projects = [
  {
    number: "01",
    title: "Real-Time Fraud Detection System",
    category: "Data Engineering",
    status: "In progress",
    description: "A real-time data pipeline simulating a Tunisian banking context, combining streaming technologies and machine learning on synthetic labelled transaction data.",
    stack: ["Apache Kafka", "Spark Structured Streaming", "Docker", "Machine Learning"],
    icon: <Database size={23} />,
    note: "Built the Kafka/Docker environment, producer-consumer workflow and initial Spark feature-engineering scripts.",
    github: "https://github.com/Wiem877"
  },
  {
    number: "02",
    title: "Multi-Agent AI System",
    category: "Artificial Intelligence",
    status: "Internship project",
    description: "A multi-agent application developed during an AI Engineering internship, coordinating specialised agents to plan, execute and review tasks.",
    stack: ["Microsoft AutoGen", "Azure OpenAI GPT-4o", "Python", "Streamlit"],
    icon: <BrainCircuit size={23} />,
    note: "Implemented Planner, Executor and Critic agents with GroupChat coordination, loop-prevention logic and a file-path security hook.",
    github: "https://github.com/Wiem877"
  },
  {
    number: "03",
    title: "Hospital Patient Data ETL",
    category: "Data Engineering",
    status: "Academic project",
    description: "An ETL workflow for hospital patient data, structured for analytical use in a data warehouse.",
    stack: ["ETL", "Data Warehousing", "Star Schema"],
    icon: <Workflow size={23} />,
    note: "Designed and built the data transformation flow and dimensional model using a star schema.",
    github: "https://github.com/Wiem877"
  },
  {
    number: "04",
    title: "E-commerce Website",
    category: "Web Development",
    status: "Personal project",
    description: "A complete online store configured with WooCommerce, from shop setup to product presentation.",
    stack: ["WordPress", "WooCommerce"],
    icon: <Layers3 size={23} />,
    note: "Built and configured an e-commerce website using WooCommerce.",
    github: "https://github.com/Wiem877"
  },
  {
    number: "05",
    title: "AI-Generated Software Testing",
    category: "Software Testing",
    status: "Academic project",
    description: "An academic QA project exploring AI-generated test suites across several dimensions of software quality.",
    stack: ["AI-assisted testing", "Functional testing", "Cross-browser QA"],
    icon: <Code2 size={23} />,
    note: "Worked on cross-browser, functional, performance and responsive testing coverage.",
    github: "https://github.com/Wiem877"
  }
];

const skillGroups = [
  { title: "Programming & Tools", icon: <Code2 />, skills: ["Python", "Git & GitHub", "Docker", "Jira"] },
  { title: "Data Engineering", icon: <Database />, skills: ["Apache Kafka", "Spark Structured Streaming", "ETL", "Data Warehousing", "Star Schema"] },
  { title: "AI & Machine Learning", icon: <BrainCircuit />, skills: ["Supervised Machine Learning", "KNN", "Naive Bayes", "Linear Regression", "ANN", "CNN", "Microsoft AutoGen", "Multi-Agent Systems"] },
  { title: "Cloud & Web", icon: <Cloud />, skills: ["Azure OpenAI", "AWS RDS", "AWS DynamoDB", "WooCommerce", "Streamlit"] },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Data Engineering", "Artificial Intelligence", "Web Development", "Software Testing"];
  const visibleProjects = filter === "All" ? projects : projects.filter(p => p.category === filter);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>WIEM<span>.</span></a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["About", "Skills", "Projects", "Experience", "Contact"].map(item =>
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-cta" href="/Wiem-Dadi-CV.pdf" target="_blank" rel="noreferrer">View CV <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> OPEN TO INTERNSHIP & FREELANCE OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M WIEM DADI</p>
            <h1>Building with data.<br /><span>Thinking with AI.</span></h1>
            <p className="hero-description">
              I'm a Data Engineering student passionate about building data pipelines,
              intelligent systems and practical AI-powered applications.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Let's connect <ArrowRight size={17} /></a>
              <a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub profile <ArrowUpRight size={15} /></a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
              <span className="social-line" />
              <span className="location"><MapPin size={14} /> {profile.location}</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="hero-core">
              <div className="core-icon"><BrainCircuit size={54} strokeWidth={1.3} /></div>
              <span className="core-label">DATA × AI</span>
              <span className="core-sub">Ideas into solutions</span>
            </div>
            <div className="float-card card-kafka"><span className="float-dot purple" /> Apache Kafka <small>STREAMING</small></div>
            <div className="float-card card-python"><span className="float-dot cyan" /> Python <small>DEVELOPMENT</small></div>
            <div className="float-card card-ai"><span className="float-dot pink" /> AI Systems <small>INTELLIGENCE</small></div>
            <div className="visual-caption"><Sparkles size={14} /> Curious by nature. Engineer by practice.</div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-heading">
            <p className="section-index">01 / ABOUT</p>
            <h2>A little about <span>me.</span></h2>
          </div>
          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">I enjoy turning complex technical ideas into <span>useful, reliable solutions.</span></p>
              <p>I'm currently pursuing an Engineering Degree in Data Engineering at the Faculty of Sciences of Sfax. My interests sit at the intersection of data engineering, artificial intelligence and software development.</p>
              <p>During my AI Engineering internship at SMARTOVATE LTD, a Microsoft Partner based in London, I worked on a multi-agent AI system using Microsoft AutoGen and Azure OpenAI GPT-4o. I enjoy learning by building, experimenting and documenting what I create.</p>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
            </div>
            <div className="about-facts">
              <div className="fact-card"><span className="fact-number">02</span><span className="fact-label">Engineering degree<br />year</span></div>
              <div className="fact-card"><span className="fact-number">AI</span><span className="fact-label">Internship experience<br />at SMARTOVATE LTD</span></div>
              <div className="fact-card"><span className="fact-number">05</span><span className="fact-label">Projects showcased<br />on this portfolio</span></div>
              <div className="fact-card"><span className="fact-number">∞</span><span className="fact-label">Curiosity to learn<br />and improve</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-heading">
            <p className="section-index">02 / TOOLKIT</p>
            <h2>Technologies I <span>work with.</span></h2>
            <p className="section-subtitle">A growing toolkit for data, AI and software projects.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map(group => (
              <article className="skill-card" key={group.title}>
                <div className="skill-icon">{group.icon}</div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
          <p className="skills-footnote">Skills shown reflect tools and topics used in my academic, personal and internship projects.</p>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-heading projects-heading">
            <div><p className="section-index">03 / SELECTED WORK</p><h2>Things I've <span>built.</span></h2></div>
            <p className="section-subtitle">A selection of academic, personal and internship projects.</p>
          </div>
          <div className="filter-row">
            {filters.map(item => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}
          </div>
          <div className="projects-grid">
            {visibleProjects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-top"><span className="project-number">{project.number}</span><span className="project-status">{project.status}</span></div>
                <div className="project-icon">{project.icon}</div>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-note">{project.note}</p>
                <div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
                <a className="project-link" href={project.github} target="_blank" rel="noreferrer">View GitHub profile <ExternalLink size={14} /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <div className="section-heading">
            <p className="section-index">04 / EXPERIENCE & EDUCATION</p>
            <h2>Where I've <span>learned.</span></h2>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-date">JUNE 2026 — JULY 2026</div>
              <div className="timeline-content">
                <span className="timeline-type">PROFESSIONAL EXPERIENCE</span>
                <h3>AI Engineering Intern</h3>
                <h4>SMARTOVATE LTD · London, UK (Remote)</h4>
                <ul>
                  <li>Designed a multi-agent AI system with Microsoft AutoGen and Azure OpenAI GPT-4o.</li>
                  <li>Coordinated Planner, Executor and Critic agents through GroupChat.</li>
                  <li>Implemented loop-prevention logic, a file-path security hook and package handling.</li>
                  <li>Developed a Streamlit app for CSV analysis and automatic debugging with an AI chatbot.</li>
                </ul>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-date">2026 — PRESENT</div>
              <div className="timeline-content">
                <span className="timeline-type">EDUCATION</span>
                <h3>Engineering Degree in Data Engineering</h3>
                <h4>Faculty of Sciences of Sfax (FSS) · Sfax, Tunisia</h4>
                <p>Second-year engineering student, building foundations in data engineering, AI and software development.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-date">2022 — 2023</div>
              <div className="timeline-content">
                <span className="timeline-type">EDUCATION</span>
                <h3>Baccalaureate in Informatic Sciences</h3>
                <h4>Final grade: 16.68/20 · Highest Honors (Très Bien)</h4>
                <p>Graduated with a final average of 16.68/20 and the “Très Bien” distinction.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <p className="section-index">05 / GET IN TOUCH</p>
            <h2>Have a project or<br /><span>opportunity in mind?</span></h2>
            <p className="contact-copy">I'm open to learning opportunities, internships and freelance collaborations. Feel free to reach out.</p>
            <a className="button button-primary contact-button" href={`mailto:${profile.email}?subject=Let's%20connect`}>Say hello <ArrowUpRight size={17} /></a>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><Mail size={17} /> {profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <span><MapPin size={17} /> {profile.location}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">WIEM<span>.</span></a>
        <p>Designed & built with curiosity by Wiem Dadi.</p>
        <span>© {new Date().getFullYear()} · All rights reserved.</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
