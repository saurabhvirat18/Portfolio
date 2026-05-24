import React from 'react';
import { STATS } from '../data/data';
import './Hero.css';

function Hero() {
  const scrollTo = (section) => {
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="about" className="hero">
      <div className="hero__glow hero__glow--purple" />
      <div className="hero__glow hero__glow--teal" />

      <div className="hero__content">
        <p className="hero__label">Full-stack developer &amp; designer</p>

        <h1 className="hero__headline">
          Crafting digital<br />
          <em>experiences</em><br />
          with purpose.
        </h1>

        <div className="hero__bottom">
          <p className="hero__bio">
            I'm Saurabh — a product engineer with 6 years of experience turning
            complex ideas into elegant, high-performance interfaces. Based in San Francisco.
          </p>
          <div className="hero__ctas">
            <button className="btn btn--primary" onClick={() => scrollTo('work')}>
              View Work
            </button>
            <button className="btn btn--outline" onClick={() => scrollTo('contact')}>
              Get in touch
            </button>
          </div>
        </div>

        <div className="hero__stats">
          {STATS.map(({ num, label }) => (
            <div key={label} className="hero__stat">
              <span className="hero__stat-num">{num}</span>
              <span className="hero__stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
