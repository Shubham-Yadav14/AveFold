import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Moon, Sun, Sparkles } from 'lucide-react';

const skills = [
  { name: 'Next.js', type: 'Framework', icon: <span className="next-mark">N</span>, color: 'next' },
  { name: 'Express.js', type: 'Backend', icon: <span className="express-mark">ex</span>, color: 'express' },
  { name: 'PostgreSQL', type: 'Database', icon: <span className="pg-mark">◉</span>, color: 'postgres' },
];

export default function App() {
  const [dark, setDark] = useState(true);
  return <main className={dark ? 'page dark' : 'page light'}>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/><div className="grain"/>
    <nav className="nav"><a className="brand" href="#home"><span className="brand-dot"/>SY<span className="brand-period">.</span></a><div className="nav-right"><span className="availability"><span/> Available for opportunities</span><button className="theme-toggle" aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} onClick={() => setDark(!dark)}>{dark ? <Sun size={17}/> : <Moon size={17}/>}<span>{dark ? 'Light' : 'Dark'} mode</span></button></div></nav>
    <section className="hero" id="home"><div className="hero-copy"><div className="eyebrow"><Sparkles size={13}/> THE PERSON BEHIND THE CODE</div><h1>Shubham<br/><span>Yadav<span className="name-dot">.</span></span></h1><div className="role-line"><span className="role-rule"/> Software Developer</div><p className="intro">I turn curious ideas into thoughtful digital experiences. Building for the web, one good detail at a time.</p><a className="scroll-link" href="#about">A LITTLE ABOUT ME <ArrowDownRight size={15}/></a></div>
      <div className="portrait-wrap"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="portrait-card"><div className="portrait-top"><span>IN THE FLOW</span><span className="live-dot"/></div><div className="portrait-art"><div className="art-circle"/><div className="art-sun"/><div className="art-horizon"/><div className="art-mountain mountain-back"/><div className="art-mountain mountain-front"/><div className="art-silhouette"><div className="head"/><div className="body"/></div><div className="art-stars">✳ <span>✦</span> ·</div></div><div className="portrait-bottom"><span>CREATING WITH INTENTION</span><span>01 / 03</span></div></div><div className="float-chip chip-code"><span>{'{ }'}</span> clean code</div><div className="float-chip chip-idea"><Sparkles size={14}/> curious by nature</div></div>
    </section>
    <section className="about" id="about"><div className="section-heading"><span className="section-index">01</span><h2>A few things<br/>I work with<span className="name-dot">.</span></h2><p>Tools are just the beginning.<br/>Here are a few of my favorites.</p></div><div className="skills-grid">{skills.map((skill, i) => <article className={`skill-card ${skill.color}`} key={skill.name} style={{animationDelay:`${i * 120}ms`}}><div className="skill-top"><span>0{i+1} / TOOLKIT</span><ArrowUpRight size={16}/></div><div className="skill-icon">{skill.icon}</div><div className="skill-info"><div><h3>{skill.name}</h3><span>{skill.type}</span></div><span className="skill-arrow">↗</span></div></article>)}</div></section>
    <footer><a className="brand" href="#home"><span className="brand-dot"/>SY<span className="brand-period">.</span></a><span>MADE WITH CURIOSITY <span className="heart">✳</span> © 2025</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </main>;
}
