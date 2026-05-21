import { useState } from 'react';

export default function SignInModal({ onClose }) {
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phone.length < 10) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 800);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onClose();
    }, 800);
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        {step === 'phone' ? (
          <>
            <h3>Sign In</h3>
            <p className="sub">Enter your mobile number to continue</p>
            <form onSubmit={handleSendOtp}>
              <div className="form-group">
                <div className="phone-input">
                  <select defaultValue="+91" aria-label="Country code">
                    <option value="+91">+91 IN</option>
                    <option value="+1">+1 US</option>
                    <option value="+44">+44 GB</option>
                    <option value="+971">+971 AE</option>
                  </select>
                  <input
                    type="tel"
                    placeholder="Mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    required
                    maxLength={10}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Loading...' : 'Continue'}
              </button>
            </form>
            <p className="modal-legal">
              By signing in, you agree to our{' '}
              <a href="#terms">Terms Of Use</a> and <a href="#privacy">Privacy Policy</a>
            </p>
          </>
        ) : (
          <>
            <h3>OTP Verification</h3>
            <p className="sub">
              Enter 6 digit code sent to Your Number.
              <button type="button" className="edit-number" onClick={() => setStep('phone')}>
                Edit
              </button>
            </p>
            <form onSubmit={handleVerifyOtp}>
              <div className="otp-inputs">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    aria-label={`Digit ${i + 1}`}
                  />
                ))}
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Loading...' : 'Verify OTP'}
              </button>
              <button type="button" className="resend-link">
                Resend OTP
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
