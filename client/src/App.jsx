import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, BrainCircuit,
  GraduationCap, Trophy, BriefcaseBusiness, Sparkles, ExternalLink, Phone,
  ChevronDown
} from 'lucide-react';
import './App.css';

function NetworkBackground() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frame;
    let particles = [];
    let mouse = { x: -1000, y: -1000 };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(65, Math.max(28, Math.floor(window.innerWidth / 22)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - .5) * .35,
        vy: (Math.random() - .5) * .35,
        r: Math.random() * 1.5 + .5
      }));
    };
    const onMove = e => { mouse = { x: e.clientX, y: e.clientY }; };
    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach((p, i) => {
        if (!reducedMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
          if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;
        }
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 150) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(165,218,188,${(1 - distance / 150) * .2})`;
          ctx.lineWidth = 1; ctx.stroke();
        }
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j], x = p.x - q.x, y = p.y - q.y;
          const d = Math.sqrt(x * x + y * y);
          if (d < 125) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(165,218,188,${(1 - d / 125) * .11})`;
            ctx.lineWidth = .7; ctx.stroke();
          }
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(165,218,188,.55)'; ctx.fill();
      });
      if (!reducedMotion) frame = requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);
  return <canvas ref={canvasRef} className="network-canvas" aria-hidden="true" />;
}

const projects = [
  {
    number: '01',
    name: 'Social Media Image Forgery Detection',
    category: 'AI / IMAGE FORENSICS',
    description: 'An AI-based project focused on detecting signs of image manipulation and helping assess the authenticity of images shared across social media platforms.',
    tags: ['Python', 'AI / ML', 'OpenCV', 'ResNet18', 'Image Processing'],
    icon: BrainCircuit,
    status: 'AI PROJECT'
  },
  {
    number: '02',
    name: 'SkillBuddy',
    category: 'AI / EDUCATION TECHNOLOGY',
    description: 'An AI-powered course recommendation platform designed to guide learners toward relevant courses based on their interests, skills, and learning goals.',
    tags: ['MERN Stack', 'React', 'Node.js', 'MongoDB', 'AI'],
    icon: GraduationCap,
    status: 'WEB APPLICATION'
  },
  {
    number: '03',
    name: 'APIFIT',
    category: 'AI / API DISCOVERY & MANAGEMENT',
    description: 'AI-powered dynamic API recommendation, compatibility analysis, and lifecycle management to help developers discover APIs that match their requirements.',
    tags: ['MERN Stack', 'React', 'Express', 'MongoDB', 'AI'],
    icon: Code2,
    status: 'MAJOR PROJECT'
  }
];

const skillGroups = [
  { title: 'Programming Languages', items: ['Java', 'Python', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Frontend Development', items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Backend Development', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Databases & Tools', items: ['MongoDB', 'MySQL', 'Git', 'GitHub'] },
  { title: 'AI / Machine Learning', items: ['TensorFlow', 'OpenCV', 'ResNet18'] },
  { title: 'Core Computer Science', items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] }
];

const journey = [
  { date: '2023 — 2027', title: 'B.Tech — Information Technology', place: 'St. Martin’s Engineering College', text: 'Building a strong foundation in software development, computer science, and emerging technologies.' },
  { date: 'SKILL DEVELOPMENT', title: 'MERN Stack & DSA', place: 'Continuous learning', text: 'Practising problem-solving and developing full-stack applications with modern web technologies.' },
  { date: 'INTERNSHIP', title: 'QSpiders', place: 'Technical training experience', text: 'Learning industry-oriented software development concepts and strengthening practical skills.' },
  { date: 'PROJECT WORK', title: 'AI-Powered Applications', place: 'Academic and personal projects', text: 'Exploring practical applications of artificial intelligence through image analysis, recommendations, and developer tools.' }
];

const achievements = [
  ['IT Department Topper', 'Academic achievement'],
  ['150+ DSA Problems', 'Problem-solving practice'],
  ['Cisco Python Essentials', 'Certification'],
  ['QUANTANOVA V1', 'Selected among 500+ participants · 2025']
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [['Home', '#home'], ['About', '#about'], ['Journey', '#journey'], ['Projects', '#projects'], ['Skills', '#skills'], ['Contact', '#contact']];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <NetworkBackground />
      <div className="background-grid" aria-hidden="true" />
      <div className="glow glow-one" aria-hidden="true" />
      <div className="glow glow-two" aria-hidden="true" />
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>KR<span>.</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-menu open' : 'nav-menu'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s connect <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-content">
            <div className="availability"><span /> B.TECH INFORMATION TECHNOLOGY · 2027</div>
            <p className="hero-overline">HELLO, I’M</p>
            <h1>KOLANUPAKA<br /><span>RASAVIKA</span><i>.</i></h1>
            <p className="hero-role">FULL STACK DEVELOPER <b>·</b> AI ENTHUSIAST</p>
            <p className="hero-description">I enjoy building useful web applications, exploring artificial intelligence, and turning ideas into practical digital experiences.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="text-button" href="mailto:rasavikakolanupaka18@gmail.com">Get in touch <Mail size={16} /></a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/KOLANUPAKA-RASAVIKA" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href="https://www.linkedin.com/in/rasavika-kolanupaka-637979328/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href="mailto:rasavikakolanupaka18@gmail.com"><Mail size={17} /> Email</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-outer"><span className="orbit-dot" /></div>
            <div className="orbit orbit-inner"><span className="orbit-dot" /></div>
            <div className="orbit-core"><span>KR</span><small>BUILD · CREATE · INNOVATE</small></div>
            <div className="float-tag tag-one">REACT.JS</div>
            <div className="float-tag tag-two">NODE.JS</div>
            <div className="float-tag tag-three">AI / ML</div>
          </div>
          <a className="scroll-cue" href="#about"><ChevronDown size={16} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-heading"><span>01 / ABOUT</span><div /></div>
          <div className="about-layout">
            <div><h2>Curious mind.<br /><em>Purposeful builder.</em></h2></div>
            <div className="about-text">
              <p>I’m a B.Tech Information Technology student at <strong>St. Martin’s Engineering College</strong>, graduating in 2027. I’m interested in full-stack development and artificial intelligence, and I enjoy learning by building projects.</p>
              <p>My goal is to create practical, user-friendly applications that solve real problems while continuously improving my technical and problem-solving skills.</p>
              <div className="highlight-row">
                <div className="highlight-card"><Sparkles /><strong>IT Department Topper</strong><span>Academic highlight</span></div>
                <div className="highlight-card"><BriefcaseBusiness /><strong>QSpiders</strong><span>Internship / training</span></div>
              </div>
            </div>
          </div>
          <div className="education-card">
            <div className="education-icon"><GraduationCap /></div>
            <div><span className="tiny-label">2023 — 2027</span><h3>Bachelor of Technology</h3><p>Information Technology · St. Martin’s Engineering College</p></div>
            <div className="education-side">B.TECH<br /><b>IT</b></div>
          </div>
        </section>

        <section className="section-wrap section-block" id="journey">
          <div className="section-heading"><span>02 / JOURNEY</span><div /></div>
          <div className="section-title-row"><h2>Learning by <em>doing.</em></h2><p>Education, experiences, and milestones that shape my growth.</p></div>
          <div className="journey-grid">
            {journey.map((item, i) => <article className="journey-card" key={item.title}>
              <span className="tiny-label">{item.date}</span><div className="journey-number">0{i + 1}</div>
              <h3>{item.title}</h3><strong>{item.place}</strong><p>{item.text}</p>
            </article>)}
          </div>
          <div className="achievement-heading"><Trophy /><h3>Achievements & certifications</h3></div>
          <div className="achievement-grid">
            {achievements.map(([title, detail], i) => <div className="achievement-card" key={title}><span>0{i + 1}</span><div><strong>{title}</strong><small>{detail}</small></div><ArrowUpRight size={16} /></div>)}
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-heading"><span>03 / PROJECTS</span><div /></div>
          <div className="section-title-row"><h2>Ideas into <em>applications.</em></h2><p>Selected academic projects and experiments.</p></div>
          <div className="projects-grid">
            {projects.map(project => {
              const Icon = project.icon;
              return <article className="project-card" key={project.number}>
                <div className="project-top"><span>{project.number} / {project.category}</span><Icon size={23} /></div>
                <h3>{project.name}</h3><p>{project.description}</p>
                <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="project-bottom"><span>{project.status}</span><ExternalLink size={16} /></div>
              </article>;
            })}
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-heading"><span>04 / SKILLS</span><div /></div>
          <div className="section-title-row"><h2>Tools I <em>work with.</em></h2><p>A growing toolkit that evolves with every project.</p></div>
          <div className="skills-grid">
            {skillGroups.map((group, i) => <article className="skills-card" key={group.title}><span className="tiny-label">0{i + 1} / {group.title.toUpperCase()}</span><div>{group.items.map(item => <span className="skill-pill" key={item}>{item}</span>)}</div></article>)}
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="section-heading"><span>05 / CONTACT</span><div /></div>
          <div className="contact-layout">
            <div><span className="tiny-label">HAVE AN IDEA OR OPPORTUNITY?</span><h2>Let’s build<br /><em>something great.</em></h2><p>I’m open to learning opportunities, collaborations, and conversations about technology.</p></div>
            <div className="contact-links">
              <a href="mailto:rasavikakolanupaka18@gmail.com"><Mail /><span><small>EMAIL</small>rasavikakolanupaka18@gmail.com</span><ArrowUpRight /></a>
              <a href="https://www.linkedin.com/in/rasavika-kolanupaka-637979328/" target="_blank" rel="noreferrer"><Linkedin /><span><small>LINKEDIN</small>Connect with me</span><ArrowUpRight /></a>
              <a href="https://github.com/KOLANUPAKA-RASAVIKA" target="_blank" rel="noreferrer"><Github /><span><small>GITHUB</small>Explore my repositories</span><ArrowUpRight /></a>
              <a href="tel:+917013085524"><Phone /><span><small>PHONE</small>+91 7013085524</span><ArrowUpRight /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home">KR<span>.</span></a><span>DESIGNED & BUILT WITH CURIOSITY</span><span>© 2026 KOLANUPAKA RASAVIKA</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}
