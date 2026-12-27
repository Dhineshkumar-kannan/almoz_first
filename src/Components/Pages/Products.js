import React from 'react';
import { CTA, FeatureCard, PageHero, SectionTitle } from '../UI';

const products = [
 {icon:'bi-chat-square-text', title:'AI assistants', description:'Conversational experiences that help teams find information, support customers and complete routine tasks.'},
 {icon:'bi-diagram-3', title:'Workflow automation', description:'Connected processes that reduce repetitive work and help information move between systems.'},
 {icon:'bi-activity', title:'Data intelligence', description:'Dashboards and data workflows that turn scattered information into clearer decisions.'},
 {icon:'bi-shield-check', title:'Security utilities', description:'Practical security-focused tools and assessment workflows for stronger digital hygiene.'},
 {icon:'bi-mortarboard', title:'Learning platforms', description:'Digital learning experiences, assessments and progress tools for training initiatives.'},
 {icon:'bi-boxes', title:'Custom digital products', description:'Purpose-built applications shaped around a specific user need or business opportunity.'}
];
export default function Products() {
 return <>
  <PageHero eyebrow="PRODUCTS & SOLUTIONS" title="Useful intelligence." accent="Designed for action." description="Explore the kinds of digital products and solution concepts Almoz can help shape, prototype and develop."/>
  <section className="section-pad"><div className="container"><SectionTitle eyebrow="SOLUTION AREAS" title="Built around the" accent="way work happens." description="These are solution directions, not claims of already-launched commercial products. Each can be scoped to your needs."/><div className="feature-grid">{products.map((p,i)=><FeatureCard key={p.title} {...p} number={`0${i+1}`}/>)}</div></div></section>
  <section className="dark-section section-pad"><div className="container product-banner"><div><span className="eyebrow">FROM CONCEPT TO PRODUCT</span><h2>Start with a problem.<br/><span>Build something useful.</span></h2><p>We can help you explore a product idea, validate its core workflow and define a sensible first version before investing in a larger build.</p></div><div className="product-orbit"><div className="product-orbit-core"><i className="bi bi-lightbulb"/></div><span className="product-orbit-tag tag-a">Discover</span><span className="product-orbit-tag tag-b">Prototype</span><span className="product-orbit-tag tag-c">Build</span></div></div></section>
  <CTA title="Have a product idea?" description="Let's explore the problem, the people it serves and the smallest useful version we can build." button="Discuss a product idea"/>
 </>;
}
