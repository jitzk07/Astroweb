import { Link } from 'react-router-dom';
import { assets } from '../data/assets';
import './ServiceIcons.css';

const services = [
  { label: 'Free Kundali', image: assets.freeKundali, to: '/chat-with-astrologer' },
  { label: "Today's Panchang", image: assets.todayPanchang, to: '/' },
  { label: 'Puja Booking', image: assets.pujaBooking, to: '/contact' },
  { label: 'Daily Horoscope', image: assets.dailyHoroscope, to: '/blog' },
  { label: 'Astromall', image: assets.astromall, to: '/chat-with-astrologer' },
  { label: 'Blogs', image: assets.blogIcon, to: '/blog' },
];

export default function ServiceIcons() {
  return (
    <section className="services-section">
      <div className="container">
        <div className="services-grid">
          {services.map((s) => (
            <Link key={s.label} to={s.to} className="service-item">
              <img src={s.image} alt={s.label} loading="lazy" />
              <span>{s.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
