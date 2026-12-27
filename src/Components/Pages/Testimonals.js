import React from 'react';
import { CTA, PageHero, SectionTitle } from '../UI';

const principles=[
 ['Learning should be practical','The strongest learning experience connects each concept to an exercise, a project or a real decision.'],
 ['Progress needs feedback','Clear feedback helps learners understand what is working and what to improve next.'],
 ['Confidence comes from doing','Building, testing and explaining work turns knowledge into demonstrable capability.']
];
export default function Testimonials() {
 return <>
  <PageHero eyebrow="LEARNING PHILOSOPHY" title="Growth is built" accent="one step at a time." description="A learning experience should be practical, supportive and focused on helping people demonstrate what they know."/>
  <section className="section-pad"><div className="container"><SectionTitle eyebrow="WHAT WE VALUE" title="The experience we" accent="aim to create." description="We are building a learning culture around useful practice, honest feedback and steady progress."/><div className="feature-grid three">{principles.map((p,i)=><article className="feature-card" key={p[0]}><div className="feature-top"><span className="feature-icon"><i className="bi bi-chat-heart"/></span><span className="feature-number">0{i+1}</span></div><h3>{p[0]}</h3><p>{p[1]}</p></article>)}</div></div></section>
  <section className="dark-section section-pad"><div className="container quote-panel"><div className="quote-mark">“</div><blockquote>Don't measure learning only by what you finish. Measure it by what you can now confidently build, explain and improve.</blockquote><span>THE ALMOZ LEARNING PRINCIPLE</span></div></section>
  <CTA title="Ready to start your learning journey?" description="Tell us what you want to learn and where you'd like to go next." button="Explore learning paths"/>
 </>;
}
