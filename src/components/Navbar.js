import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../data/data';
import './Navbar.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('About');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (section) => {
    setActive(section);
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <span className="navbar__brand">Saurabh</span>

      <div className="navbar__links">
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            className={`navbar__link ${active === link ? 'active' : ''}`}
            onClick={() => scrollTo(link)}
          >
            {link}
          </button>
        ))}
      </div>

      <div className="navbar__status">
        <span className="navbar__dot" />
        <span className="navbar__status-text">Available</span>
      </div>
    </nav>
  );
}

export default Navbar;
