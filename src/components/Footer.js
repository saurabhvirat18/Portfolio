import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <span className="footer__brand">Saurabh</span>
      <span className="footer__copy">© {new Date().getFullYear()} · Designed &amp; built with care</span>
    </footer>
  );
}

export default Footer;
