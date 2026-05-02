// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// const Home: React.FC = () => {
//   const navigate = useNavigate();
//   const logout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };

//   return (
//     <div style={{padding:24}}>
//       <h1>Home</h1>
//       <p>Protected content for signed-in users.</p>
//       <button onClick={logout} className="btn">Logout</button>
//     </div>
//   );
// };

// export default Home;

import React from "react";
import "./Home.css";
// import heroImg from "./assets/hero.png";
// import logo from "./assets/logo.png";
import { useNavigate } from 'react-router-dom';


const Home = () => {
  const navigate = useNavigate();
  const onLogin = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

   const onSignup = () => {
    localStorage.removeItem('user');
    navigate('/register');
  };

  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-left">
          {/* <img src={logo} alt="Logo" className="nav-logo" /> */}
          <span className="brand-name">Smart Budget Booking</span>
        </div>

        <div className="nav-right">
          <button className="nav-btn login" onClick={onLogin}>Log In</button>
          <button className="nav-btn signup" onClick={onSignup}>Sign Up</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>
            Plan Smart.  
            <span className="highlight">Spend Less.</span>  
            Travel More.
          </h1>
          <p className="hero-subtitle">
            Your AI-powered budget travel assistant—helping you find the most affordable flights, hotels, and experiences.
          </p>

          <button className="cta-btn" onClick={onSignup}>Get Started Free</button>
        </div>

        <div className="hero-img-container">
          {/* <img src={heroImg} alt="Hero Travel" className="hero-img" /> */}
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <h2 className="section-title">Why Choose Us?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>AI Price Optimization</h3>
            <p>Get smart insights powered by AI to help you stay within your budget.</p>
          </div>

          <div className="feature-card">
            <h3>Smart Booking Suggestions</h3>
            <p>Find the best deals across flights, hotels, and services instantly.</p>
          </div>

          <div className="feature-card">
            <h3>Simple Budget Controls</h3>
            <p>Track, adjust, and manage your travel spending effortlessly.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Smart Budget Booking. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;