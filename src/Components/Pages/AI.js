import React, { useEffect, useState } from 'react';
import { AIOrb } from '../GlobalEffects';

const AI = () => {
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!running) return;
    setStep(0);
    const timers = [700, 1500, 2300, 3100].map((delay, i) => setTimeout(() => setStep(i + 1), delay));
    const done = setTimeout(() => setRunning(false), 3900);
    return () => { timers.forEach(clearTimeout); clearTimeout(done); };
  }, [running]);
  const stages = ['Waking up the intelligence layer', 'Mapping your request', 'Connecting ideas and context', 'Ready for the next instruction'];
  return <div className="ai-page">
    <section className="ai-stage page-hero"><div className="container ai-stage-grid"><div className="ai-copy"><span className="eyebrow"><i className="bi bi-stars"/> ALMOZ INTELLIGENCE</span><h1>Meet <span>ALMOZ AI.</span><br/>Ideas into intelligent action.</h1><p>A glimpse into the AI experience we are building — designed to help people explore ideas, simplify workflows, and move from questions to possibilities.</p><div className="ai-actions"><button className="button button-primary" onClick={() => setRunning(true)} disabled={running}>{running ? 'Processing…' : 'Start AI sequence'} <i className="bi bi-arrow-up-right"/></button><a className="button button-outline" href="/contact">Build with us</a></div><div className="ai-type-line">THINKING <i/> BUILDING <i/> EVOLVING</div><div className="ai-status"><span className="status-dot"/> {running ? 'PROCESSING REQUEST' : 'SYSTEM STANDBY'} <span className="status-divider"/> CONCEPT EXPERIENCE</div></div><div className="ai-visual"><AIOrb/><div className="orb-label label-top">NEURAL CORE <b>ACTIVE</b></div><div className="orb-label label-bottom">ALMOZ / AI <b>01.0</b></div></div></div></section>
    <section className="section-pad ai-process"><div className="container"><div className="section-heading"><span className="eyebrow">LIVE INTERFACE PREVIEW</span><h2>A little look inside the process.</h2><p>This is an interactive visual demo, not a connected AI assistant yet.</p></div><div className="process-panel"><div className="process-top"><span><i className="bi bi-cpu"/> ALMOZ CORE</span><span className="process-live"><i/> {running ? 'RUNNING' : 'IDLE'}</span></div><div className="process-body"><div className="process-orb-mini"><AIOrb compact/></div><div className="process-output"><small>PROCESS LOG</small><h3>{running ? stages[Math.max(0, step - 1)] : 'Waiting for an instruction…'}</h3><p>{running ? 'The interface is moving through a simulated intelligence workflow.' : 'Start the sequence to see the ALMOZ loading language in action.'}</p><div className="process-track"><span style={{width: `${running ? step * 25 : 0}%`}}/></div><div className="process-steps">{stages.map((s, i) => <span key={s} className={step > i ? 'done' : ''}>{String(i + 1).padStart(2, '0')} {s}</span>)}</div></div></div></div></div></section>
    <section className="section-pad ai-capabilities"><div className="container"><div className="section-heading"><span className="eyebrow">DESIGNED FOR WHAT'S NEXT</span><h2>Intelligence with a human purpose.</h2></div><div className="ai-cap-grid">{[['bi-lightning-charge','Faster workflows','Reduce repetitive effort and keep momentum.'],['bi-diagram-3','Connected thinking','Bring information, tools, and ideas together.'],['bi-shield-check','Responsible by design','Build with clarity, privacy, and human oversight.']].map(([icon,title,desc])=><article className="ai-cap-card" key={title}><i className={`bi ${icon}`}/><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
  </div>;
};
export default AI;
