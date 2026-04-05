
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../components/SplashLogin.css';

const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name || !email || !password) return setError('Please fill all fields.');
    if (password !== confirm) return setError('Passwords do not match.');
    // demo: store user and redirect
    localStorage.setItem('user', email);
    navigate('/home');
  };

  return (
    <div className="login-page">
      <div className="login-card fade-in" role="main">
        <h2 className="login-title">Create an account</h2>
        <p className="subtitle">Join Smart Budget Booking — quick and simple.</p>

        <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
          <div className="input-wrap">
            <div className="input-icon">👤</div>
            <input
              className="input"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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

          <div className="input-wrap">
            <div className="input-icon">🔒</div>
            <input
              className="input"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="input-wrap">
            <div className="input-icon">🔒</div>
            <input
              className="input"
              placeholder="Confirm password"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </div>

          {error && <div style={{ color: '#ffcccb', marginTop: 8 }}>{error}</div>}

          <button className="login-btn" type="submit">Create account</button>
        </form>

        <div className="divider">Already have an account?</div>
        <div style={{ textAlign: 'center' }}>
          <a href="/login" className="signup-link">Sign in</a>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;