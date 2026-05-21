import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import StarRating from '../components/StarRating';
import { assets } from '../data/assets';
import { getAstrologerBySlug, defaultGifts, defaultReviews } from '../data/astrologers';
import './AstrologerDetail.css';

export default function AstrologerDetail() {
  const { slug } = useParams();
  const astrologer = getAstrologerBySlug(slug);
  const [selectedGift, setSelectedGift] = useState(null);

  if (!astrologer) {
    return (
      <main className="page-main container not-found-page">
        <h1>Astrologer not found</h1>
        <Link to="/chat-with-astrologer" className="btn btn-primary">Browse Astrologers</Link>
      </main>
    );
  }

  const {
    name,
    image,
    specialties,
    languages,
    experience,
    price,
    rating,
    reviews,
    categories,
    about,
    qualification,
    online,
  } = astrologer;

  return (
    <main className="page-main astro-detail-page">
      <div className="container">
        <div className="astro-detail-hero">
          <div className="astro-detail-photo-wrap">
            <img src={image} alt={name} className="astro-detail-photo" />
            {online && <span className="online-badge">Online</span>}
          </div>
          <div className="astro-detail-meta">
            <h1>{name}</h1>
            <p className="detail-specialties">{specialties.join(' • ')}</p>
            <p className="detail-lang">
              <img src={assets.languageIcon} alt="" className="meta-icon" />
              {languages.join(', ')}
            </p>
            <div className="detail-stats">
              <span>Reviews: {reviews}</span>
              <span>|</span>
              <span>
                Rating: <StarRating value={rating} /> <strong>{rating}</strong>
              </span>
              <span>|</span>
              <span>
                <img src={assets.experienceIcon} alt="" className="meta-icon" />
                Exp: {experience} Years
              </span>
            </div>
            <Link to="/chat-with-astrologer" className="btn btn-primary btn-chat-cta">
              <img src={assets.chatIcon} alt="" /> Chat ₹ {price} /Min
            </Link>
          </div>
        </div>

        <div className="astro-detail-grid">
          <div className="astro-detail-main">
            <section className="detail-block">
              <h3>Specialization</h3>
              <ul className="tag-list">
                {categories.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>

            <section className="detail-block">
              <h3>About My Services</h3>
              <p>{about}</p>
            </section>

            <section className="detail-block">
              <h3>Experience & Qualification</h3>
              <p>{qualification}</p>
            </section>

            <section className="detail-block">
              <h3>Send Gift to Expert</h3>
              <div className="gifts-grid">
                {defaultGifts.map((g) => (
                  <button
                    key={g.name}
                    type="button"
                    className={`gift-card ${selectedGift === g.name ? 'selected' : ''}`}
                    onClick={() => setSelectedGift(g.name)}
                  >
                    <span className="gift-name">{g.name}</span>
                    <span className="gift-price">₹ {g.price}</span>
                  </button>
                ))}
              </div>
              <button type="button" className="btn btn-accent" disabled={!selectedGift}>
                Send {selectedGift ? selectedGift : 'Gift'}
              </button>
            </section>

            <section className="detail-block">
              <h3>Reviews ({reviews})</h3>
              <ul className="reviews-list">
                {defaultReviews.map((r, i) => (
                  <li key={i} className="review-item">
                    <img src={assets.secureIcon} alt="" className="review-avatar" />
                    <div>
                      <strong>{r.author}</strong>
                      <p>{r.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="astro-detail-sidebar">
            <div className="sidebar-card">
              <img src={image} alt={name} />
              <h4>{name}</h4>
              <p className="sidebar-price">
                <img src={assets.rupeeIcon} alt="" /> ₹ {price}/Min
              </p>
              <Link to="/chat-with-astrologer" className="btn btn-primary" style={{ width: '100%' }}>
                Start Chat Now
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
