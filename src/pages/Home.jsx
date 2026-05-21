import { Link } from 'react-router-dom';
import ServiceIcons from '../components/ServiceIcons';
import PanchangCard from '../components/PanchangCard';
import AstrologerCard from '../components/AstrologerCard';
import BlogCard from '../components/BlogCard';
import AppDownload from '../components/AppDownload';
import { assets } from '../data/assets';
import { astrologers } from '../data/astrologers';
import { blogs } from '../data/blogs';
import './Home.css';

const features = [
  {
    icon: '🔮',
    title: 'Expert Astrologers',
    desc: 'We connect you with experienced astrologers from different domains such as Vedic astrology, tarot, numerology, and more. You can choose the right expert based on your needs and preferences.',
  },
  {
    icon: '💬',
    title: 'Real-Time Chat Consultation',
    desc: 'Get instant guidance through our easy-to-use chat system. No waiting, no complications — just direct and meaningful conversations with astrologers anytime.',
  },
  {
    icon: '🔒',
    title: '100% Privacy & Security',
    desc: 'Your personal information and conversations are completely confidential. We follow strict data protection practices to ensure a safe and secure user experience.',
  },
  {
    icon: '⚡',
    title: 'Instant & Affordable Access',
    desc: 'Get quick consultations at budget-friendly rates with no waiting time and flexible recharge options.',
  },
];

export default function Home() {
  return (
    <main className="page-main home-page">
      <section className="hero-banner">
        <div className="container hero-banner-inner">
          <div className="hero-banner-content">
            <p className="hero-tag">Get Consultation from Experts</p>
            <h1>Chat with Astrologers</h1>
            <p className="hero-desc">
              Connect with verified astrology experts for love, career, marriage, finance and life guidance.
            </p>
            <div className="hero-actions">
              <Link to="/chat-with-astrologer" className="btn btn-primary btn-lg">
                <img src={assets.chatIcon} alt="" className="btn-icon" /> Chat With Astrologer
              </Link>
              <Link to="/chat-with-astrologer" className="btn btn-outline btn-lg hero-call">
                <img src={assets.callIcon} alt="" className="btn-icon dark" /> Call Astrologer
              </Link>
            </div>
          </div>
          <img
            src={assets.homeAnalyze}
            alt="Online astrology consultation"
            className="hero-banner-img"
            loading="eager"
          />
        </div>
      </section>

      <ServiceIcons />
      <PanchangCard />

      <section className="section astrologers-carousel-section">
        <div className="container">
          <h2 className="section-title">OUR AstrologerS</h2>
          <p className="section-subtitle">
            Get in touch with the best Online Astrologers, anytime & anywhere!
          </p>
          <div className="astro-carousel">
            {astrologers.map((a) => (
              <AstrologerCard key={a.id} astrologer={a} compact />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/chat-with-astrologer" className="btn btn-primary">
              View All Astrologers
            </Link>
          </div>
        </div>
      </section>

      <section className="section report-banner">
        <div className="container report-banner-inner">
          <img src={assets.homeReport} alt="Astrology reports" loading="lazy" />
          <div>
            <h2>Get Detailed Astrology Reports</h2>
            <p>Personalized kundli, horoscope and life predictions from expert astrologers.</p>
            <Link to="/chat-with-astrologer" className="btn btn-accent">Explore Reports</Link>
          </div>
        </div>
      </section>

      <section className="section blogs-preview">
        <div className="container">
          <div className="section-header-row">
            <h2 className="section-title" style={{ marginBottom: 0 }}>Latest Blogs</h2>
            <Link to="/blog" className="see-all">See All</Link>
          </div>
          <div className="blog-grid">
            {blogs.slice(0, 3).map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section">
        <div className="container about-grid">
          <img src={assets.aboutUs} alt="About Astroflare" className="about-img" loading="lazy" />
          <div className="about-text">
            <span className="about-label">About AstroeGuru</span>
            <h2>Talk to Astrologers Anytime, Anywhere</h2>
            <p>
              AstroeGuru is a modern astrology consultation platform designed to connect users with
              experienced astrologers through real-time chat and guidance. We simplify access to astrology
              by bringing trusted experts directly to your screen.
            </p>
            <p>
              Our mission is to make astrology accessible, reliable, and easy to use for everyone. We aim
              to empower individuals with meaningful insights that help them make confident life decisions.
            </p>
            <Link to="/about" className="btn btn-outline">Learn More</Link>
          </div>
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Astroflare?</h2>
          <p className="section-subtitle">
            Trusted platform to connect with verified Astrologers for accurate guidance
          </p>
          <div className="features-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AppDownload />
    </main>
  );
}
