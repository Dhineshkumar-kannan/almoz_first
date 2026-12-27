import React from 'react';
import { Link } from 'react-router-dom';
import { CTA, FeatureCard, PageHero, SectionTitle } from '../UI';

const items = [
  {icon:'bi-window-stack', title:'Web development', description:'Responsive websites, portals and web applications designed for performance, accessibility and growth.'},
  {icon:'bi-phone', title:'Mobile app development', description:'User-focused mobile experiences that connect your customers, teams and services.'},
  {icon:'bi-brain', title:'AI & machine learning', description:'AI assistants, intelligent workflows, data solutions and machine-learning applications.'},
  {icon:'bi-shield-lock', title:'Cybersecurity services', description:'Web application security reviews, vulnerability assessment and practical remediation guidance.'},
  {icon:'bi-gear-wide-connected', title:'QA & test automation', description:'Functional, API, mobile and performance testing to improve product quality and release confidence.'},
  {icon:'bi-cloud-check', title:'Cloud & integration', description:'Connect platforms, automate workflows and prepare applications for dependable deployment.'}
];
export default function Services() {
 return <>
  <PageHero eyebrow="WHAT WE DO" title="From complex challenges" accent="to clear solutions." description="A connected set of digital capabilities to help you design, build, test and improve with confidence."/>
  <section className="section-pad"><div className="container"><SectionTitle eyebrow="OUR SERVICES" title="The capabilities to" accent="move ideas forward." description="Choose a focused service or combine capabilities around a larger product goal."/><div className="feature-grid">{items.map((x,i)=><FeatureCard key={x.title} {...x} number={`0${i+1}`}/>)}</div></div></section>
  <section className="process-section section-pad"><div className="container"><SectionTitle eyebrow="HOW WE WORK" title="A practical path from" accent="idea to impact."/><div className="process-grid">{[['01','Discover','Understand the goal, users, constraints and success criteria.'],['02','Define','Shape the scope, priorities, architecture and delivery plan.'],['03','Build & validate','Develop in focused steps and test quality throughout.'],['04','Improve','Launch thoughtfully, learn from feedback and keep evolving.']].map(x=><div className="process-step" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div></div></section>
  <section className="section-pad"><div className="container service-note"><div><h2>Not sure what you need <span>yet?</span></h2><p>Tell us what you're trying to achieve. We can help turn an early idea into a clear starting point.</p></div><Link className="button button-primary" to="/contact">Discuss your requirement <i className="bi bi-arrow-up-right"/></Link></div></section>
  <CTA/>
 </>;
}
