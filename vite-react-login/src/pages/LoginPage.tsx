import React from 'react';
import LoginForm from '../components/LoginForm';
import '../styles/Login.css';

const LoginPage: React.FC = () => {
  return (
    <div className="login-page">
      <div className="login-card" role="main">
        <h2 className="login-title">Welcome back</h2>
        <p className="login-sub">Sign in to continue</p>
        <LoginForm />
        <div className="login-footer">
          <a href="/register" className="link">Create account</a>
          <a href="/forgot" className="link">Forgot password?</a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;