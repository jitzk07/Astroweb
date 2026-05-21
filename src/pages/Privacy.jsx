import './Legal.css';

export default function Privacy() {
  return (
    <main className="page-main legal-page">
      <div className="container legal-content">
        <h1>Privacy Policy</h1>
        <p className="legal-date">Effective Date: 02/03/2026</p>

        <p>
          astroflare.in (&quot;we&quot;, &quot;Montjave Ventures Private Limited&quot;, &quot;Astroflare&quot;)
          is committed to protect the privacy of users of the website. Please read this privacy policy
          carefully to understand how the website uses your information.
        </p>

        <section>
          <h2>User&apos;s Consent</h2>
          <p>
            By accessing the website and using it, you expressly consent to the privacy policy regarding
            collecting, maintaining, using, processing and disclosing your personal information in
            accordance with this Privacy Policy.
          </p>
        </section>

        <section>
          <h2>Types of Data Collected</h2>
          <ul>
            <li>Personal Identifiable Information: Name, phone number (mandatory for OTP)</li>
            <li>Sensitive Personal Data: Birth details for astrology services</li>
            <li>Non-Personal Information: IP address, browser type, device information</li>
            <li>Transactional Data: Payment details via secure third-party gateways</li>
          </ul>
        </section>

        <section>
          <h2>Purpose and Use of Data</h2>
          <p>
            Information collected may be used for providing services, personalization, customer support,
            analytics, and compliance with legal obligations.
          </p>
        </section>

        <section>
          <h2>Data Retention</h2>
          <p>
            Personal information will be retained as long as necessary to fulfil the purposes outlined
            in this Privacy Policy and to comply with legal obligations.
          </p>
        </section>

        <section>
          <h2>Third-Party Sharing</h2>
          <p>
            The Website may share user information with payment gateway providers, analytics providers,
            and astrologers for delivering services. We do not sell or rent user data for marketing.
          </p>
        </section>

        <section>
          <h2>Security Measures</h2>
          <p>
            Personal information is collected on secured servers and transactions are encrypted using
            industry-standard security practices.
          </p>
        </section>

        <section>
          <h2>Grievance Officer</h2>
          <p>
            <strong>Grievance Officer:</strong> Mr. Rajesh Sing<br />
            <strong>Email:</strong> support@astroflare.in<br />
            <strong>Response Time:</strong> Within 7 working days
          </p>
        </section>

        <section>
          <h2>Disclaimer</h2>
          <p>
            Astroflare is a platform connecting users and astrologers. We do not guarantee the accuracy
            of predictions or advice provided. All disputes shall be governed by Indian law, jurisdiction
            Karnataka, India.
          </p>
        </section>
      </div>
    </main>
  );
}
