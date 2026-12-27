import React from 'react';
import { Link } from 'react-router-dom';

export function Eyebrow({children}) { return <div className="eyebrow"><span />{children}</div>; }
export function PageHero({eyebrow, title, accent, description, children, compact=false}) {
  return <section className={`page-hero ${compact ? 'page-hero-compact' : ''}`}><div className="container hero-grid"><div className="hero-copy"><Eyebrow>{eyebrow}</Eyebrow><h1>{title} <span>{accent}</span></h1><p>{description}</p>{children}</div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-core"><div className="core-mark">A<span>.</span></div><div className="core-caption">IDEAS → IMPACT</div></div><div className="float-chip chip-top"><i className="bi bi-cpu" /> Intelligent</div><div className="float-chip chip-bottom"><i className="bi bi-shield-check" /> Secure by design</div><div className="hero-spark spark-one" /><div className="hero-spark spark-two" /></div></div></section>;
}
export function SectionTitle({eyebrow, title, accent, description, center=false}) {
  return <div className={`section-title ${center ? 'text-center' : ''}`}><Eyebrow>{eyebrow}</Eyebrow><h2>{title} <span>{accent}</span></h2>{description && <p>{description}</p>}</div>;
}
export function CTA({title="Have an idea worth building?", description="Let's turn your next challenge into a clear, practical digital solution.", button="Start a conversation"}) {
  return <section className="cta-section"><div className="container cta-inner"><div><Eyebrow>LET'S BUILD WHAT'S NEXT</Eyebrow><h2>{title}</h2><p>{description}</p></div><Link to="/contact" className="button button-light">{button} <i className="bi bi-arrow-up-right" /></Link></div></section>;
}
export function FeatureCard({icon, title, description, number}) {
  return <article className="feature-card"><div className="feature-top"><span className="feature-icon"><i className={`bi ${icon}`} /></span>{number && <span className="feature-number">{number}</span>}</div><h3>{title}</h3><p>{description}</p><span className="feature-arrow"><i className="bi bi-arrow-up-right" /></span></article>;
}
