import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Eyebrow, PageHero } from '../UI';

export default function Contact() {
 const form=useRef();
 const [status,setStatus]=useState('');
 const [category,setCategory]=useState('Project enquiry');
 const sendEmail=async(e)=>{
  e.preventDefault();
  const service=process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_ch93s9w';
  const template=process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_awcs5jc';
  const publicKey=process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'H_dsJrz8soO92PEwV';
  setStatus('Sending your message…');
  try { await emailjs.sendForm(service,template,form.current,{publicKey}); setStatus('Thank you. Your message has been sent.'); form.current.reset(); setCategory('Project enquiry'); }
  catch(err){ setStatus('We could not send your message right now. Please try again later.'); }
 };
 return <>
  <PageHero eyebrow="CONTACT ALMOZ" title="Let's make something" accent="meaningful." description="Tell us what you're planning, what isn't working or what you'd like to learn. We'll use your message to understand the best next step."/>
  <section className="section-pad contact-section"><div className="container contact-grid"><div className="contact-aside"><Eyebrow>START A CONVERSATION</Eyebrow><h2>Good things begin with a <span>clear conversation.</span></h2><p>Share a little context and we'll take it from there. You don't need a complete brief to get started.</p><div className="contact-points"><div><i className="bi bi-lightbulb"/><span><b>Have an idea?</b><small>Tell us about your product or project.</small></span></div><div><i className="bi bi-shield-check"/><span><b>Need technical support?</b><small>Describe the challenge you're facing.</small></span></div><div><i className="bi bi-mortarboard"/><span><b>Want to learn?</b><small>Share your interests and current level.</small></span></div></div></div>
  <form className="contact-form" ref={form} onSubmit={sendEmail}><div className="form-heading"><span>01 — YOUR DETAILS</span><h3>Send us a message</h3></div><div className="form-row"><label>Your name<input name="user_name" type="text" placeholder="Enter your name" required/></label><label>Email address<input name="user_gmail" type="email" placeholder="you@example.com" required/></label></div><div className="form-row"><label>Phone (optional)<input name="user_phone" type="tel" placeholder="+91"/></label><label>What can we help with?<select name="category" value={category} onChange={e=>setCategory(e.target.value)}><option>Project enquiry</option><option>AI solutions</option><option>Cybersecurity</option><option>Training / Internship</option><option>Other</option></select></label></div><label>Subject<input name="user_subject" type="text" placeholder="A short subject" required/></label><label>Tell us a little more<textarea name="message" rows="5" placeholder="What are you looking to achieve?" required/></label><button className="button button-primary form-submit" type="submit">Send enquiry <i className="bi bi-arrow-up-right"/></button>{status&&<p className="form-status" role="status">{status}</p>}<small className="form-privacy">Please avoid including passwords, payment details or other sensitive information.</small></form></div></section>
 </>;
}
