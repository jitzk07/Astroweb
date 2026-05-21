import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import { assets } from '../data/assets';
import './AstrologerCard.css';

export default function AstrologerCard({ astrologer, compact = false }) {
  const { slug, name, image, specialties, languages, experience, price, rating, reviews, online } =
    astrologer;

  if (compact) {
    return (
      <Link to={`/astrologer-details/${slug}`} className="astro-compact">
        <div className="astro-compact-img-wrap">
          <img src={image} alt={name} loading="lazy" />
          {online && <span className="compact-online">●</span>}
        </div>
        <span className="astro-compact-name">{name}</span>
        <span className="astro-compact-rating">Reviews: {reviews ?? Math.round(rating)}</span>
      </Link>
    );
  }

  return (
    <article className="astro-card">
      <Link to={`/astrologer-details/${slug}`} className="astro-card-link">
        <div className="astro-card-top">
          <div className="astro-avatar-wrap">
            <img src={image} alt={name} className="astro-avatar" loading="lazy" />
            {online && <span className="online-badge">Online</span>}
          </div>
          <div className="astro-info">
            <h3>{name}</h3>
            <p className="astro-specialties">
              <img src={assets.secureIcon} alt="" className="secure-icon" />
              {specialties.join(' | ')}
            </p>
            <p className="astro-lang">
              <img src={assets.languageIcon} alt="" className="inline-icon" />
              {languages.join(' • ')}
            </p>
            <p className="astro-exp">
              <img src={assets.experienceIcon} alt="" className="inline-icon" />
              Experience: {experience} Years
            </p>
            <p className="astro-price">
              <img src={assets.rupeeIcon} alt="" className="inline-icon" />
              ₹ {price}/Min
            </p>
          </div>
          <div className="astro-rating">
            <span className="rating-num">{rating}</span>
            <StarRating value={Math.min(rating, 5)} />
          </div>
        </div>
      </Link>
      <Link to={`/astrologer-details/${slug}`} className="btn btn-chat astro-chat-btn">
        <img src={assets.chatIcon} alt="" className="chat-btn-icon" /> Chat
      </Link>
    </article>
  );
}
