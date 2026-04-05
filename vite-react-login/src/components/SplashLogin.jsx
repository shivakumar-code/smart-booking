import React, { useState, useEffect } from "react";
import "./SplashLogin.css";

const SplashLogin = () => {
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLogin(true);
    }, 2000); // splash duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="splash-container">
      {/* Background */}
      <div className="background-image" />

      {/* Splash Screen */}
      {!showLogin && (
        <div className="splash-content fade-in">
          <img
            src="/logo.png"
            alt="App Logo"
            className="logo"
          />
          <h1 className="title">Smart Budget Booking</h1>
          <p className="subtitle">Plan Smart, Spend Less, Travel More</p>

          <div className="powered">
            <div className="ai-icon"></div>
            <span>Powered by AI</span>
          </div>
        </div>
      )}

      {/* Login Screen */}
      {showLogin && (
        <div className="login-card slide-up">
          <h2 className="login-title">Log In</h2>

          <input type="email" className="input" placeholder="Email address" />

          <input type="password" className="input" placeholder="Password" />

          <button className="login-btn">Log In</button>

          <p className="signup-text">
            Don’t have an account? <span className="signup-link">Sign Up</span>
          </p>

          <div className="powered bottom-powered">
            <div className="ai-icon"></div>
            <span>Powered by AI</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SplashLogin;
