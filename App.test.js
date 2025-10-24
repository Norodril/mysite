import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Experience from './pages/Experience';
import Education from './pages/Education';
import Automations from './pages/Automations';
import ProjectsAndInvolvements from './pages/ProjectsAndInvolvements';
import Contact from './pages/Contact';
import bgAudio from './assets/backgroundaudio.mp3';
import clickSound from './assets/DigitalClick.mp3';
import aiVideo from './assets/mybackground.mp4';
import scrollImage from './assets/backgroundimage.png';
import './App.css';

function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [buttonsVisible, setButtonsVisible] = useState([]);
  const navigate = useNavigate();

  const buttonList = [
    { name: "Experience", path: "/experience" },
    { name: "Education", path: "/education" },
    { name: "Automations", path: "/automations" },
    { name: "Projects/Involvements", path: "/projectsandinvolvements" },
    { name: "Contact Me", path: "/contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.5);
      setButtonsVisible(buttonList.map((btn, index) => window.scrollY > (window.innerHeight * 0.5 + index * 150)));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      {/* Video Background */}
      <video autoPlay loop muted playsInline className="background-video">
        <source src={aiVideo} type="video/mp4" />
      </video>

      {/* Scroll Image Overlay */}
      <img src={scrollImage} alt="Scroll background" className="overlay-image" style={{ opacity: scrolled ? 1 : 0 }} />

      {/* Foreground Content */}
      <header className="App-header" style={{ position: 'relative', zIndex: 10 }}>
        <h1 className="bitcount-grid-single-title">Hi, I’m Lir</h1>
        <p>Welcome to my Portfolio</p>
        <p style={{ fontSize: '2rem', color: '#fff' }}>↓</p>
      </header>

      {/* Sidebar Buttons */}
      <div className="sidebar">
        {buttonList.map((btn, index) => (
          <div key={index} className={`sidebar-button-container ${buttonsVisible[index] ? 'visible' : ''}`}>
            <div className="button-bar"></div>
            <button
              onClick={() => {
                new Audio(clickSound).play();
                navigate(btn.path);
              }}
            >
              {btn.name}
            </button>
          </div>
        ))}
      </div>

      {/* Bottom GitHub Button */}
      <div className="bottom-button-container">
        <button
          onClick={() => {
            new Audio(clickSound).play();
            window.open('https://github.com/Norodril', '_blank');
          }}
          className="bottom-button"
        >
          GitHub Page
        </button>
      </div>

      <div style={{ height: '200vh' }}></div>
    </div>
  );
}

function App() {
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        console.log('Autoplay blocked. User interaction required.');
      });
    }
  }, []);

  return (
    <Router>
      {/* Background audio plays once on page load */}
      <audio ref={audioRef} src={bgAudio} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/education" element={<Education />} />
        <Route path="/automations" element={<Automations />} />
        <Route path="/projectsandinvolvements" element={<ProjectsAndInvolvements />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;