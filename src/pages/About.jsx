import { Link } from 'react-router-dom';
import { assets } from '../data/assets';
import './About.css';

export default function About() {
  return (
    <main className="page-main about-page">
      <div className="container">
        <h1>About Us</h1>

        <div className="about-hero">
          <img src={assets.aboutUs} alt="About Astroflare" loading="lazy" />
          <div>
            <p>
              Astroflare is a modern digital platform designed to connect users with experienced
              astrologers through a simple, secure, and user-friendly chat-based experience. Our goal
              is to make astrology accessible, reliable, and meaningful for everyone, regardless of
              location.
            </p>
            <p>
              We understand that life brings questions, uncertainties, and important decisions.
              Astroflare provides a space where users can seek guidance, clarity, and insights from
              astrologers across various domains including Vedic astrology, tarot reading, numerology,
              and more — all through real-time chat.
            </p>
          </div>
        </div>

        <section className="about-block">
          <h2>Our Mission</h2>
          <p>
            Our mission is to simplify access to astrology services and empower individuals with
            guidance that helps them make informed life decisions. We aim to bridge the gap between
            traditional astrology knowledge and modern technology by offering a seamless digital
            experience.
          </p>
        </section>

        <section className="about-block">
          <h2>What We Offer</h2>
          <ul>
            <li>One-to-one chat consultations with astrologers</li>
            <li>Personalized astrology insights based on your details</li>
            <li>Secure and private communication</li>
            <li>Instant access to multiple astrology experts</li>
            <li>Affordable and transparent pricing</li>
          </ul>
        </section>

        <section className="about-block">
          <h2>Our Approach</h2>
          <p>
            Astroflare operates as a platform that connects users and independent astrologers. We focus
            on providing a smooth, secure, and efficient system where users can easily choose and consult
            astrologers based on their preferences. Astrology is a guidance-based service — we do not
            guarantee outcomes, and users are encouraged to use their own judgment.
          </p>
        </section>

        <section className="about-block">
          <h2>Trust & Security</h2>
          <p>
            We prioritize user privacy and data protection. All user interactions are handled with
            strict confidentiality, and we implement industry-standard security practices.
          </p>
        </section>

        <section className="about-block">
          <h2>Our Vision</h2>
          <p>
            To become a trusted and widely accessible digital platform for astrology services in India,
            enabling millions of users to seek guidance conveniently through technology.
          </p>
        </section>

        <section className="about-block company-info">
          <h2>Company Information</h2>
          <p><strong>Company Name:</strong> Montjave Ventures Private Limited</p>
          <p>
            <strong>Address:</strong> 2nd Floor, Crescent-4, Regus Centre, Prestige Shantiniketan, ITPL
            Main Road, Hoodi Village, Whitefield, Bengaluru, Karnataka - 560066
          </p>
          <p>
            <strong>Email:</strong>{' '}
            <a href="mailto:support@astroflare.in">support@astroflare.in</a>
          </p>
          <p>
            <strong>Phone:</strong> <a href="tel:+919187147192">+91-9187147192</a>
          </p>
          <p>
            <strong>Website:</strong> www.astroflare.in
          </p>
        </section>

        <div className="about-cta">
          <Link to="/chat-with-astrologer" className="btn btn-primary btn-lg">
            Start Your Consultation
          </Link>
        </div>
      </div>
    </main>
  );
}
