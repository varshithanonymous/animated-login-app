import React from 'react';
import './styles.css';

export default function App() {
  return (
    <div className="login-page-container">
      <div className="gradient-border-wrap">
        <div className="login-card-glass">
          <h2 className="login-title">Welcome Back</h2>
          <form className="login-form">
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input 
                type="email" 
                id="email" 
                placeholder="your.email@example.com" 
                required 
              />
            </div>
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password" 
                placeholder="••••••••" 
                required 
              />
            </div>
            <button type="submit" className="login-button">
              Login
            </button>
            <div className="login-links">
              <a href="#forgot" className="link">Forgot Password?</a>
              <a href="#signup" className="link">Sign Up</a>
            </div>
          </form>
        </div>
      </div>
      <div className="background-blob blob-one"></div>
      <div className="background-blob blob-two"></div>
    </div>
  );
}
