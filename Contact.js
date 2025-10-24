import React from 'react';
import { useNavigate } from 'react-router-dom';
import bgImage from '../assets/backgroundimage.png';
import clickSound from '../assets/DigitalClick.mp3'; // ← import click sound
import './Contact.css';

function Contact() {
  const navigate = useNavigate();

  const handleBack = () => {
    // Play click sound
    new Audio(clickSound).play();

    // Navigate to home
    navigate('/');

    // Scroll to bottom after a short delay to ensure page is rendered
    setTimeout(() => {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth', // optional for smooth scroll
      });
    }, 100);
  };

  return (
    <div
      className="contact-page"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        color: '#fff',
        padding: '50px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      {/* Back Button in top-left */}
      <button
        className="back-button"
        onClick={handleBack}
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          backgroundColor: 'rgba(0,0,0,0.7)',
          color: '#fff',
          border: '1px solid #0ff',
          borderRadius: '10px',
          padding: '8px 15px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
      >
        ← Back
      </button>

      <h1
        style={{
          fontSize: '2.5rem',
          textShadow: '2px 2px 8px black',
          marginBottom: '40px',
          marginTop: '60px', // To prevent overlap with button
        }}
      >
        Contact Me
      </h1>

      <div
        style={{
          maxWidth: '600px',
          textAlign: 'center',
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: '30px',
          borderRadius: '15px',
        }}
      >
        <p style={{ fontSize: '1.5rem', marginBottom: '20px' }}>
          Email:{' '}
          <a
            href="mailto:lir.doron@gmail.com"
            style={{ color: '#0ff', textDecoration: 'none' }}
          >
            lir.doron@gmail.com
          </a>
        </p>
        <p style={{ fontSize: '1.5rem', marginBottom: '20px' }}>
          Phone:{' '}
          <a
            href="tel:6692251815"
            style={{ color: '#0ff', textDecoration: 'none' }}
          >
            669-225-1815
          </a>
        </p>
        <p style={{ fontSize: '1.5rem', marginBottom: '20px' }}>
          LinkedIn:{' '}
          <a
            href="https://www.linkedin.com/in/lir-doron-27b168232/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#0ff', textDecoration: 'none' }}
          >
            View Profile
          </a>
        </p>
      </div>
    </div>
  );
}

export default Contact;
