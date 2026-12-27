import React, { useState } from 'react';
import { CTA, PageHero, SectionTitle } from '../UI';

const projects = [
 {id:1, type:'Concept', category:'AI', title:'Knowledge assistant', desc:'A concept for helping teams search internal knowledge through a guided conversational interface.', stack:'AI · Search · UX'},
 {id:2, type:'Capability', category:'Security', title:'Application security review', desc:'A sample engagement structure for identifying common web application risks and prioritising remediation.', stack:'OWASP · ZAP · Reporting'},
 {id:3, type:'Concept', category:'Web', title:'Learning management portal', desc:'A responsive learning portal concept for course discovery, learner progress and assessment workflows.', stack:'React · API · Responsive UI'},
 {id:4, type:'Capability', category:'Automation', title:'Quality automation framework', desc:'A reusable testing approach for repeatable browser checks, regression coverage and release confidence.', stack:'Python · Selenium · Pytest'},
 {id:5, type:'Concept', category:'Data', title:'Operations insights dashboard', desc:'A dashboard concept that brings key operational indicators into one readable decision-making view.', stack:'SQL · Python · Power BI'},
 {id:6, type:'Concept', category:'Mobile', title:'Connected service app', desc:'A mobile-first service experience concept for bookings, notifications and customer updates.', stack:'Mobile · UX · Integration'}
];
export default function Projects() {
 const [filter,setFilter] = useState('All');
 const categories=['All','AI','Security','Web','Automation','Data','Mobile'];
 const visible=projects.filter(p=>filter==='All'||p.category===filter);
 return <>
  <PageHero eyebrow="SELECTED WORK & CAPABILITIES" title="Thoughtful ideas." accent="Practical execution." description="A view of the problem spaces, solution concepts and engineering capabilities Almoz is focused on. Examples are illustrative unless marked as verified client work."/>
  <section className="section-pad"><div className="container"><SectionTitle eyebrow="PROJECT EXPLORER" title="Explore our" accent="solution thinking." description="Filter by capability to see the types of challenges we can help address."/><div className="filter-row">{categories.map(c=><button key={c} className={`filter-button ${filter===c?'selected':''}`} onClick={()=>setFilter(c)}>{c}</button>)}</div><div className="project-grid">{visible.map((p,i)=><article className="project-card" key={p.id}><div className={`project-art project-art-${(i%4)+1}`}><span>{p.category}</span><i className="bi bi-arrow-up-right"/></div><div className="project-meta"><span>{p.type}</span><span>{p.stack}</span></div><h3>{p.title}</h3><p>{p.desc}</p></article>)}</div></div></section>
  <CTA title="Your challenge could be next." description="Share the outcome you're aiming for and let's map a practical way to get there."/>
 </>;
}
