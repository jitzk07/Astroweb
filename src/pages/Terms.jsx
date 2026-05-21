import './Legal.css';

export default function Terms() {
  return (
    <main className="page-main legal-page">
      <div className="container legal-content">
        <h1>Terms & Conditions</h1>
        <p className="legal-date">Effective Date: 02/03/2026</p>

        <p>
          Welcome to Astroflare operated by Montjave Ventures Private Limited. By using our website and
          services, you agree to these Terms & Conditions.
        </p>

        <section>
          <h2>Services</h2>
          <p>
            Astroflare provides a digital platform connecting users with independent astrologers for
            chat-based consultations. Services are guidance-based; we do not guarantee specific outcomes.
          </p>
        </section>

        <section>
          <h2>User Eligibility</h2>
          <p>Users must be 18 years of age or older to use the platform.</p>
        </section>

        <section>
          <h2>Payments & Pricing</h2>
          <p>
            Consultation charges are displayed per astrologer (per minute). Payments are processed through
            secure third-party payment gateways. All pricing is transparent before consultation begins.
          </p>
        </section>

        <section>
          <h2>User Conduct</h2>
          <p>
            Users agree not to misuse the platform, harass astrologers, or share unlawful content during
            consultations. We reserve the right to suspend accounts violating these terms.
          </p>
        </section>

        <section>
          <h2>Limitation of Liability</h2>
          <p>
            Astroflare is not liable for advice given by independent astrologers. Users should exercise
            personal judgment in all life decisions.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Montjave Ventures Private Limited<br />
            support@astroflare.in | +91-9187147192<br />
            Whitefield, Bengaluru, Karnataka - 560066
          </p>
        </section>
      </div>
    </main>
  );
}
