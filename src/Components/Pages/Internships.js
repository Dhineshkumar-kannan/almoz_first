import React from 'react';
import { Link } from 'react-router-dom';
import { CTA, FeatureCard, PageHero, SectionTitle } from '../UI';

const tracks=[
 {icon:'bi-code-slash',title:'Python & automation',description:'Build Python foundations, work with APIs and create browser automation tests.'},
 {icon:'bi-window',title:'Web development',description:'Learn HTML, CSS, JavaScript and React by creating responsive web experiences.'},
 {icon:'bi-shield-lock',title:'Cybersecurity fundamentals',description:'Understand web security basics, common vulnerabilities and safe testing practices.'},
 {icon:'bi-bar-chart',title:'Data analytics',description:'Work with spreadsheets, SQL, Python and dashboards to communicate insights.'},
 {icon:'bi-phone',title:'Mobile application testing',description:'Explore mobile app quality, test design, device coverage and issue reporting.'},
 {icon:'bi-palette',title:'UI/UX design',description:'Practice user flows, wireframes, visual systems and interactive prototypes.'}
];
export default function Internships() {
 return <>
  <PageHero eyebrow="LEARNING & INTERNSHIPS" title="Learn the concepts." accent="Build the confidence." description="Explore practical learning pathways designed around guided practice, portfolio work and the habits of real technology teams. Programme availability and terms are confirmed individually."/>
  <section className="section-pad"><div className="container"><SectionTitle eyebrow="LEARNING PATHWAYS" title="Choose a direction." accent="Start building." description="Select a track that matches your interests. The final curriculum, duration and format can be tailored to the batch."/><div className="feature-grid">{tracks.map((t,i)=><FeatureCard key={t.title} {...t} number={`0${i+1}`}/>)}</div></div></section>
  <section className="dark-section section-pad"><div className="container"><SectionTitle eyebrow="THE LEARNING EXPERIENCE" title="From learning to" accent="demonstrable work."/><div className="process-grid">{[['01','Learn','Understand the tools, terminology and core concepts.'],['02','Practice','Complete guided exercises and focused technical tasks.'],['03','Create','Build a project that demonstrates your learning.'],['04','Present','Document your work and explain the decisions behind it.']].map(x=><div className="process-step" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div></div></section>
  <section className="section-pad"><div className="container service-note"><div><h2>Want to know which track <span>fits you?</span></h2><p>Tell us your current level and learning goal. We can help you identify a suitable starting point.</p></div><Link className="button button-primary" to="/contact">Enquire about a programme <i className="bi bi-arrow-up-right"/></Link></div></section>
  <CTA title="Your next skill starts with one step." button="Ask about learning paths"/>
 </>;
}
