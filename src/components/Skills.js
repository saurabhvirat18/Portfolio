import React, { useState, useEffect, useRef } from 'react';
import { SKILLS, TOOLS, LEARNING } from '../data/data';
import './Skills.css';

function Skills() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="skills__inner">
        <p className="section-label">Expertise</p>
        <h2 className="section-title" style={{ marginBottom: '64px' }}>Skills &amp; tools</h2>

        <div className="skills__grid">
          {/* Left: Skill bars */}
          <div>
            <p className="section-label" style={{ marginBottom: '32px' }}>Core skills</p>
            <div className="skills__bars">
              {SKILLS.map((skill) => (
                <div key={skill.name} className="skill-row">
                  <div className="skill-row__meta">
                    <span className="skill-row__name">{skill.name}</span>
                    <span className="skill-row__pct">{skill.level}%</span>
                  </div>
                  <div className="skill-bar__bg">
                    <div
                      className="skill-bar__fill"
                      style={{ width: animate ? `${skill.level}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Tools + Learning */}
          <div>
            <p className="section-label" style={{ marginBottom: '32px' }}>Tools &amp; technologies</p>
            <div className="skills__chips">
              {TOOLS.map((tool) => (
                <span key={tool} className="skill-chip">{tool}</span>
              ))}
            </div>

            <div className="skills__learning">
              <p className="section-label" style={{ marginBottom: '18px' }}>Currently learning</p>
              <ul className="skills__learning-list">
                {LEARNING.map((item) => (
                  <li key={item} className="skills__learning-item">
                    <span className="skills__learning-dot" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
