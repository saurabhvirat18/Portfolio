import React, { useState } from 'react';
import { CONTACT_INFO } from '../data/data';
import './Contact.css';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with your preferred form submission logic (e.g. EmailJS, Formspree)
    console.log('Form submitted:', form);
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__glow" />
      <div className="contact__inner">
        <div className="contact__grid">

          {/* Left: Info */}
          <div className="contact__info">
            <p className="contact__accent-label">Get in touch</p>
            <h2 className="contact__heading">
              Let's build something<br />
              <em>together.</em>
            </h2>
            <p className="contact__desc">
              Open to full-time roles, freelance projects, and interesting
              collaborations. Response within 24 hours.
            </p>
            <ul className="contact__links">
              {CONTACT_INFO.map(({ label, value }) => (
                <li key={label} className="contact__link-row">
                  <span className="contact__link-key">{label}</span>
                  <span className="contact__link-val">{value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Form */}
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label className="contact__field-label" htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                className="contact__input"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact__field">
              <label className="contact__field-label" htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                className="contact__input"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact__field">
              <label className="contact__field-label" htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project..."
                className="contact__input contact__textarea"
                rows={4}
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn--primary contact__submit">
              {sent ? 'Message sent ✓' : 'Send message →'}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
