import { useState } from 'react';
import { assets } from '../data/assets';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <main className="page-main contact-page">
      <div className="container">
        <h1 className="contact-title">Contact Us</h1>

        <div className="contact-grid">
          <div className="contact-info">
            <img src={assets.logo} alt="Astroflare" className="contact-logo" />
            <h2>Astroflare</h2>
            <p className="contact-tagline">Consult Online Astrologer Anytime</p>

            <div className="contact-detail">
              <span className="icon">📍</span>
              <p>
                2nd Floor, Crescent-4, Regus Centre, Prestige Shantiniketan, ITPL Main Road, Near
                Prestige Shantiniketan, Hoodi Village, Whitefield, Bengaluru, Bengaluru Urban,
                Karnataka - 560066
              </p>
            </div>

            <div className="contact-detail">
              <span className="icon">📞</span>
              <p>
                Customer Support:{' '}
                <a href="tel:9187147192">9187147192</a>
              </p>
            </div>

            <div className="contact-detail">
              <span className="icon">✉️</span>
              <p>
                <a href="mailto:support@astroflare.in">support@astroflare.in</a>
              </p>
            </div>

            <div className="contact-social">
              <a href="#facebook"><img src={assets.fb} alt="Facebook" /></a>
              <a href="#instagram"><img src={assets.insta} alt="Instagram" /></a>
              <a href="https://wa.me/919187147192"><img src={assets.whatsapp} alt="WhatsApp" /></a>
            </div>
          </div>

          <div className="contact-form-wrap">
            <h2>Have any questions?</h2>
            <p className="form-intro">
              We are happy to help. Tell us your issue and we will get back to you at the earliest.
            </p>

            {submitted ? (
              <div className="success-msg">
                Thank you! Your message has been received. We will get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
