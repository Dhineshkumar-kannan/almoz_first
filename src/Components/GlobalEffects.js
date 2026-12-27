import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export function RouteLoader() {
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 850);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => window.clearTimeout(timer);
  }, [location.pathname]);
  if (!visible) return null;
  return <div className="route-loader" role="status" aria-label="Loading page">
    <div className="route-loader-core"><img src="/almoz-neon-loader.gif" alt="" /><span>ALMOZ</span><small>INITIALIZING EXPERIENCE</small></div>
  </div>;
}

export function SiteEffects() {
  const location = useLocation();
  useEffect(() => {
    const revealNodes = () => {
      document.querySelectorAll('main h1, main h2, main h3, main .card, main .service-card, main .feature-card, main .project-card, main .blog-card, main section > .container > p, main .content-block').forEach((el) => {
        if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
      });
      const nodes = document.querySelectorAll('[data-reveal]:not(.revealed)');
      if (!('IntersectionObserver' in window)) { nodes.forEach(n => n.classList.add('revealed')); return; }
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
      }), { threshold: 0.12 });
      nodes.forEach(n => observer.observe(n));
      return observer;
    };
    let observer = revealNodes();
    const timer = window.setTimeout(() => { if (observer) observer.disconnect(); observer = revealNodes(); }, 120);
    const onMove = (e) => {
      const cursor = document.querySelector('.smart-cursor');
      if (cursor) { cursor.style.left = `${e.clientX}px`; cursor.style.top = `${e.clientY}px`; }
      const hero = document.querySelector('.hero, .home-hero, .page-hero');
      if (!hero || window.matchMedia('(max-width: 768px)').matches) return;
      const rect = hero.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      hero.style.setProperty('--pointer-x', `${(e.clientX - rect.left) / rect.width - .5}`);
      hero.style.setProperty('--pointer-y', `${(e.clientY - rect.top) / rect.height - .5}`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.clearTimeout(timer); if (observer) observer.disconnect(); window.removeEventListener('pointermove', onMove); };
  }, [location.pathname]);
  return <div className="smart-cursor" aria-hidden="true"><span /></div>;
}

export function AIOrb({ compact = false }) {
  return <div className={`ai-orb ${compact ? 'ai-orb-compact' : ''}`} aria-hidden="true"><div className="orb-halo"/><div className="orb-ring orb-ring-one"/><div className="orb-ring orb-ring-two"/><div className="orb-core"><i/></div><span className="orb-particle p-one"/><span className="orb-particle p-two"/><span className="orb-particle p-three"/></div>;
}
