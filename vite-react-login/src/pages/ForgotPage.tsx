import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import '../components/SplashLogin.css';

const ForgotPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // demo: pretend to send reset link
    setSent(true);
    setTimeout(() => navigate('/login'), 2200);
  };

  return (
    <div className="login-page">
      <div className="login-card fade-in" role="main">
        <h2 className="login-title">Forgot password</h2>
        <p className="subtitle">Enter your email and we'll send a reset link.</p>

        <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
          <div className="input-wrap">
            <div className="input-icon">📧</div>
            <input
              className="input"
              placeholder="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button className="login-btn" type="submit" disabled={sent}>
            {sent ? 'Link sent — redirecting...' : 'Send reset link'}
          </button>
        </form>

        <div className="divider">Remembered your password?</div>
        <div style={{ textAlign: 'center' }}>
          <a href="/login" className="signup-link">Back to sign in</a>
        </div>
      </div>
    </div>
  );
};

export default ForgotPage;