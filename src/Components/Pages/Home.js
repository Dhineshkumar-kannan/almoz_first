import React from 'react';
import { Link } from 'react-router-dom';
import { CTA, Eyebrow, FeatureCard, SectionTitle } from '../UI';
import homeImage from '../Assets/homeImage.png';
import aiImage from '../Assets/Ai-Vector.png';

const services = [
  {icon:'bi-code-slash', title:'Software & product engineering', description:'Web platforms, mobile experiences and custom software built around real business workflows.'},
  {icon:'bi-robot', title:'AI & intelligent automation', description:'Practical AI assistants, data-driven workflows and automation that reduce repetitive work.'},
  {icon:'bi-shield-lock', title:'Cybersecurity & assurance', description:'Security reviews, vulnerability assessment and guidance to help protect digital assets.'},
  {icon:'bi-mortarboard', title:'Technology education', description:'Structured, hands-on learning paths designed to turn concepts into demonstrable skills.'}
];
const capabilities = ['Web & mobile development','AI and machine learning','Automation and QA engineering','Cybersecurity assessment','Cloud-ready applications','Technology training'];

export default function Home() {
  return <>
    <section className="home-hero">
      <div className="container home-hero-grid">
        <div className="home-copy">
          <Eyebrow>ALMOZ · TECHNOLOGY & INTELLIGENCE</Eyebrow>
          <h1>Build smarter.<br/><span>Move forward.</span></h1>
          <p className="hero-lead">We bring software engineering, artificial intelligence and cybersecurity together to help people and businesses make meaningful progress.</p>
          <div className="hero-actions"><Link to="/contact" className="button button-primary">Start a project <i className="bi bi-arrow-up-right"/></Link><Link to="/services" className="button button-outline">Explore capabilities <i className="bi bi-arrow-right"/></Link></div>
          <div className="hero-proof"><span className="proof-dot"/> Thoughtful technology. Practical outcomes. Built around you.</div>
        </div>
        <div className="home-visual">
          <div className="visual-glow"/>
          <img src={homeImage} alt="Abstract technology illustration representing Almoz digital solutions" className="home-visual-image"/>
          <div className="visual-panel panel-one"><span className="panel-icon"><i className="bi bi-braces"/></span><div><b>Engineering</b><small>Built to scale</small></div></div>
          <div className="visual-panel panel-two"><span className="panel-icon"><i className="bi bi-shield-check"/></span><div><b>Security</b><small>Protected by design</small></div></div>
          <div className="visual-label">IDEAS INTO DIGITAL REALITY <span>↗</span></div>
        </div>
      </div>
      <div className="hero-bottom-line container"><span>01 / WHAT WE DO</span><span>SOFTWARE · AI · SECURITY · LEARNING</span></div>
    </section>
    <section className="trust-strip"><div className="container trust-inner"><span>ONE PARTNER FOR</span>{capabilities.slice(0,4).map(x=><b key={x}>{x}</b>)}</div></section>
    <section className="section-pad"><div className="container"><SectionTitle eyebrow="OUR CAPABILITIES" title="Technology that solves" accent="real problems." description="From the first idea to the final release, we combine clear thinking with dependable execution."/><div className="feature-grid">{services.map((s,i)=><FeatureCard key={s.title} {...s} number={`0${i+1}`}/>)}</div></div></section>
    <section className="split-section section-pad"><div className="container split-grid"><div className="split-art"><div className="art-backdrop"/><img src={aiImage} alt="Artificial intelligence illustration"/><div className="art-stamp"><b>ALMOZ</b><span>Human ideas.<br/>Intelligent systems.</span></div></div><div className="split-copy"><Eyebrow>HOW WE THINK</Eyebrow><h2>Good technology starts with <span>understanding.</span></h2><p>We don't believe in adding technology for its own sake. We start by understanding the problem, define a practical path and build solutions that are useful, secure and ready to evolve.</p><ul className="check-list"><li><i className="bi bi-check2-circle"/> Clarity before complexity</li><li><i className="bi bi-check2-circle"/> Security considered from day one</li><li><i className="bi bi-check2-circle"/> Outcomes that can be tested and improved</li></ul><Link className="text-link" to="/about">Discover the Almoz approach <i className="bi bi-arrow-up-right"/></Link></div></div></section>
    <section className="dark-section section-pad"><div className="container"><SectionTitle eyebrow="A CONNECTED APPROACH" title="One ecosystem." accent="Multiple possibilities." description="Bring your idea, your business challenge or your learning goal. We'll help you find the right next step."/><div className="capability-pills">{capabilities.map((c,i)=><div className="capability-pill" key={c}><span>0{i+1}</span>{c}<i className="bi bi-arrow-up-right"/></div>)}</div></div></section>
    <section className="section-pad learning-section"><div className="container learning-card"><div><Eyebrow>LEARN BY DOING</Eyebrow><h2>Build skills that move <span>you forward.</span></h2><p>Explore practical technology learning and internship pathways with structured guidance, projects and a focus on real-world application.</p><Link to="/internships" className="button button-primary">Explore learning paths <i className="bi bi-arrow-up-right"/></Link></div><div className="learning-visual"><div className="learning-orbit"><i className="bi bi-code-slash"/><i className="bi bi-cpu"/><i className="bi bi-shield-lock"/><i className="bi bi-bar-chart-line"/></div><div className="learning-center">LEARN<br/><b>→ BUILD</b></div></div></div></section>
    <CTA/>
  </>;
}
