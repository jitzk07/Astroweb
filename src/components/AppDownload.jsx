import { assets } from '../data/assets';
import './AppDownload.css';

export default function AppDownload() {
  return (
    <section className="app-download-section">
      <div className="container app-download-inner">
        <div className="app-download-text">
          <h2>Download Astroflare App</h2>
          <p>Consult astrologers on the go — chat anytime from your mobile.</p>
          <div className="store-badges">
            <a href="#google-play" aria-label="Google Play">
              <img src={assets.googlePlay} alt="Get it on Google Play" />
            </a>
            <a href="#app-store" aria-label="App Store">
              <img src={assets.appStore} alt="Download on App Store" />
            </a>
          </div>
        </div>
        <img src={assets.homeAnalyze} alt="Astroflare app preview" className="app-preview-img" loading="lazy" />
      </div>
    </section>
  );
}
