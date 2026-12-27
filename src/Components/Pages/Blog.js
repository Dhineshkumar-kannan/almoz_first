import React, { useState } from 'react';
import { PageHero, SectionTitle } from '../UI';

const articles=[
 {id:1,category:'AI',read:'6 min read',title:'A practical way to think about AI at work',desc:'Start with a repetitive task, understand the information it needs and test whether AI can make the workflow better.'},
 {id:2,category:'Cybersecurity',read:'5 min read',title:'Security is a product habit, not a final checklist',desc:'A simple look at how teams can make security part of planning, development, testing and release.'},
 {id:3,category:'Engineering',read:'7 min read',title:'Why clear requirements make better software',desc:'Good requirements connect user needs to testable outcomes and reduce uncertainty throughout delivery.'},
 {id:4,category:'Learning',read:'4 min read',title:'Build a portfolio by solving small real problems',desc:'A focused project with clear documentation can demonstrate more than a long list of technologies.'},
 {id:5,category:'Engineering',read:'6 min read',title:'The role of automation in software quality',desc:'Automation is most useful when it supports repeatable checks and frees people to investigate harder problems.'},
 {id:6,category:'AI',read:'5 min read',title:'From prompt to workflow: making AI useful',desc:'The next step after a clever prompt is a repeatable workflow with clear inputs, checks and human oversight.'}
];
export default function Blog() {
 const [filter,setFilter]=useState('All');
 const filters=['All','AI','Cybersecurity','Engineering','Learning'];
 const visible=articles.filter(a=>filter==='All'||a.category===filter);
 return <>
  <PageHero eyebrow="ALMOZ INSIGHTS" title="Ideas, explained." accent="Knowledge, shared." description="Practical perspectives on software, AI, cybersecurity and technology learning. Clear thinking for people building what comes next."/>
  <section className="section-pad"><div className="container"><SectionTitle eyebrow="LATEST THINKING" title="Explore the" accent="insights library."/><div className="filter-row">{filters.map(f=><button key={f} className={`filter-button ${filter===f?'selected':''}`} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="article-grid">{visible.map((a,i)=><article className="article-card" key={a.id}><div className={`article-art article-art-${(i%4)+1}`}><span>{a.category}</span><i className="bi bi-journal-richtext"/></div><div className="article-meta"><span>{a.category}</span><span>{a.read}</span></div><h3>{a.title}</h3><p>{a.desc}</p><span className="article-coming">Insight preview <i className="bi bi-arrow-up-right"/></span></article>)}</div></div></section>
 </>;
}
