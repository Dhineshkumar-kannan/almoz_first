import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const links = [
    ['Home', '/'], ['About', '/about'], ['Services', '/services'],
    ['Products', '/product'], ['Projects', '/projects'],
    ['Internships', '/internships'], ['Insights', '/blog']
  ];
  return (
    <header className="site-header">
      <nav className="nav-shell container">
        <Link to="/" className="brand" onClick={close} aria-label="Almoz home">
          <img src="/almoz-neon-loader.gif" alt="" />
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
          <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`} />
        </button>
        <div className={`nav-content ${open ? 'is-open' : ''}`}>
          <div className="nav-links">
            {links.map(([label, path]) => <NavLink key={path} to={path} onClick={close} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} end={path === '/'}>{label}</NavLink>)}
          </div>
          <Link className="nav-ai-link" to="/ai" onClick={close}><i className="bi bi-stars"/> ALMOZ AI <span>NEW</span></Link>
          <Link className="button button-small button-primary nav-cta" to="/contact" onClick={close}>Let's talk <i className="bi bi-arrow-up-right" /></Link>
        </div>
      </nav>
    </header>
  );
};
export default Header;
