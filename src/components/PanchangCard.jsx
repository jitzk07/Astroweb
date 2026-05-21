import { panchang } from '../data/panchang';
import { assets } from '../data/assets';
import './PanchangCard.css';

export default function PanchangCard() {
  return (
    <section className="panchang-section">
      <div className="container">
        <div className="panchang-card">
          <div className="panchang-header">
            <img src={assets.todayPanchang} alt="" className="panchang-icon-img" />
            <div>
              <h2>Today&apos;s Panchang</h2>
              <p className="panchang-date">{panchang.date}</p>
            </div>
          </div>

          <div className="panchang-times">
            <div><span>🌅</span> Sunrise: {panchang.sunrise}</div>
            <div><span>🌇</span> Sunset: {panchang.sunset}</div>
            <div><span>🌙</span> Moonrise: {panchang.moonrise}</div>
            <div><span>🌓</span> Moonset: {panchang.moonset}</div>
          </div>

          <div className="panchang-details">
            <p><strong>Month:</strong> {panchang.month}</p>
            <p><strong>Samvat:</strong> {panchang.samvat}</p>
            <p><strong>Tithi:</strong> {panchang.tithi}</p>
            <p><strong>Nakshatra:</strong> {panchang.nakshatra}</p>
            <p><strong>Karan:</strong> {panchang.karan}</p>
            <p><strong>Yog:</strong> {panchang.yog}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
