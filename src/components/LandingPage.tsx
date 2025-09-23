import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './LandingPage.module.css';

const LandingPage: React.FC = () => {
  const [emailOrMobile, setEmailOrMobile] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Add your login logic here
    console.log('Email/Mobile:', emailOrMobile);
    
    // For now, we'll just navigate to the admin dashboard
    // In a real app, you'd validate credentials first
    if (emailOrMobile.trim()) {
      navigate('/admin');
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.backButton}>
          <button 
            onClick={handleBackToHome}
            className={styles.backBtn}
          >
            ← Back to Home
          </button>
        </div>
        
        <div className={styles.header}>
          <h1 className={styles.title}>MSCP</h1>
          <p className={styles.subtitle}>Welcome to the MSGP Admin Portal</p>
        </div>
        
        <form onSubmit={handleLogin} className={styles.form}>
          <p className={styles.instruction}>
            Please enter your email or mobile number to validate access
          </p>
          
          <div className={styles.inputGroup}>
            <input
              type="text"
              value={emailOrMobile}
              onChange={(e) => setEmailOrMobile(e.target.value)}
              placeholder="Enter your email or mobile number"
              className={styles.input}
              required
            />
          </div>
          
          <button type="submit" className={styles.loginBtn}>
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default LandingPage;