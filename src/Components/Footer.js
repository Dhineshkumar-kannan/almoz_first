import React from 'react';
import { Link } from 'react-router-dom';
import logo from './Assets/Footer-logo.png';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
        
           {/* <img src="/almoz-neon-loader.gif" alt="" /><span className="brand-word">ALMOZ</span> */}
           <img src="/almoz-neon-loader.gif" alt="" />         
          {/* <Link to="/"><img src={logo} alt="Almoz" /></Link> */}
          <p>We turn ambitious ideas into useful digital products, secure systems and future-ready skills.</p>
          <span className="footer-note">Technology with purpose. Intelligence with impact.</span>
        </div>
        <div className="footer-column"><h3>Explore</h3><Link to="/about">About Almoz</Link><Link to="/services">Our services</Link><Link to="/product">Products & solutions</Link><Link to="/projects">Selected work</Link></div>
        <div className="footer-column"><h3>Learn</h3><Link to="/internships">Internships</Link><Link to="/blog">Insights</Link><Link to="/testimonials">Testimonials</Link><Link to="/contact">Get in touch</Link></div>
        <div className="footer-contact"><h3>Start a conversation</h3><p>Have a product idea, a security challenge or a learning goal?</p><Link className="footer-email" to="/contact">Tell us what you're building <i className="bi bi-arrow-up-right" /></Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Almoz. All rights reserved.</span><span>Built for a smarter digital future.</span></div>
    </footer>
  );
}
