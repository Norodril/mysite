import React, { useEffect } from 'react';
import './Experience.css';
import bgImage from '../assets/backgroundimage.png';
import dementiaLogo from '../assets/dementia-logo.png';
import abakaLogo from '../assets/abaka-logo.png';
import photonLogo from '../assets/photon-logo.png';
import ciscoLogo from '../assets/cisco_logo.png';
import { useNavigate } from 'react-router-dom';
import clickSound from '../assets/DigitalClick.mp3'; // ← import click sound

function Experience() {
  const navigate = useNavigate();

  // Scroll to top when this page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBack = () => {
    new Audio(clickSound).play(); // play the click sound
    navigate('/'); // navigate back to home

    // Scroll to bottom after a short delay
    setTimeout(() => {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth',
      });
    }, 100);
  };

  return (
    <div className="experience-page" style={{ backgroundImage: `url(${bgImage})` }}>
      
      {/* Back Button */}
      <button
        className="back-button"
        onClick={handleBack}
        style={{
          backgroundColor: 'rgba(0,0,0,0.7)',
          color: '#fff',
          border: '1px solid #0ff',
          borderRadius: '10px',
          padding: '8px 15px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          marginBottom: '20px',
        }}
      >
        ← Back
      </button>

      <div className="experience-overlay">
        <div className="experience-container">
          <h1>Experience</h1>

          <section className="role">
            <img src={dementiaLogo} alt="Dementia Aide Logo" className="role-logo" />
            <h2>Automation Developer – Dementia Aide (Present)</h2>
            <p>
              - Currently creating mass outreach pipelines connected to LinkedIn web scrapes. <br />
              - Designing personalized email campaigns to reach leads efficiently using AI Agents. <br />
              - Creating and implementing Google Excel to email automation pipelines via make (Integromat).
            </p>
          </section>

          <section className="role">
            <img src={abakaLogo} alt="Abaka AI Logo" className="role-logo" />
            <h2>AI Trainer – Abaka AI (Present)</h2>
            <p>
              - Testing and training Large Language Models (LLMs) using Python, Ollama3, Veo3, and Vibe. <br />
              - Developing AI understanding and fine-tuning model responses for real-world applications and correct image and video generation.
            </p>
          </section>

          <section className="role">
            <img src={photonLogo} alt="Photon Inc Logo" className="role-logo" />
            <h2>Data Analyst Intern – Photon Inc (Summer 2025)</h2>
            <p>
              - Worked in the Palo Alto office at Photon Inc as a Data Science and Analytics Intern. <br />
              - Analyzed and simulated company market dynamics looking for specific trends and insight. <br />
              - Designed experiments using RAG Pipelines and created data-driven models to support strategic decisions.
            </p>
          </section>

          <section className="role">
            <img src={ciscoLogo} alt="Cisco Logo" className="role-logo" />
            <h2>Software Engineering Intern – Cisco Systems (Summer 2023)</h2>
            <p>
              - Integrated into corporate workflows, completed a variety of tasks in Python and Java. <br />
              - Collaborated with teams, and gained practical software engineering experience.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Experience;
