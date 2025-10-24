import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import bgImage from '../assets/backgroundimage.png';
import webScrapeImg from '../assets/webScrape.png';
import timerRSSImg from '../assets/RssToInstagram.png';
import googleFormsImg from '../assets/GoogleForms.png';
import phantombusterImg from '../assets/PhantomBuster.png';
import clickSound from '../assets/DigitalClick.mp3';
import './Automations.css';

function Automations() {
  const navigate = useNavigate();

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBack = () => {
    // Play click sound
    new Audio(clickSound).play();

    // Navigate to home
    navigate('/');

    // Scroll home to bottom after a short delay
    setTimeout(() => {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth',
      });
    }, 100);
  };

  return (
    <div
      className="automations-page"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="automations-overlay">
        <div className="automations-container">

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

          <h1>Automations</h1>

          {/* ---- Section 1 ---- */}
          <section id="web-scrape" className="automation-role">
            <img src={webScrapeImg} alt="Web Scrape" className="automation-logo" />
            <h2>
              <a href="#web-scrape" className="automation-link">
                Web Scrape - Google Sheets - Agent - Gmail Integration
              </a>
            </h2>
            <p>
              -Utilized web scraping tools to return a mass CSV file based on a LinkedIn search results. <br>
              </br> 
              -Iterated through each row and then fed it's information into an AI Agent which generates a personalized message including the lead's name, company, role, and Gmail
              <br></br>
              -Personalized message is linked to the gmail module and is send to the lead's inbox.
              <br></br>This system allows for large-scale, efficient outreach.
            </p>
          </section>

          {/* ---- Section 2 ---- */}
          <section id="timer-rss" className="automation-role">
            <img src={timerRSSImg} alt="Timer RSS" className="automation-logo" />
            <h2>
              <a href="#timer-rss" className="automation-link">
                Timer - RSS - Google Sheets - Agent - Instagram Integration
              </a>
            </h2>
            <p>
              -Scheduled scenario that runs through an RSS feed to find newly uploaded articles. <br>
              </br>
              -Data is sent to Google Sheets with cover photos and descriptions. <br>
              </br>
              -An AI Agent generates Instagram posts and captions that are published automatically according to a schedule.
              <br>
              </br>
              -Allows for automated social media content and growth.
            </p>
          </section>

          {/* ---- Section 3 ---- */}
          <section id="google-forms" className="automation-role">
            <img src={googleFormsImg} alt="Google Forms" className="automation-logo" />
            <h2>
              <a href="#google-forms" className="automation-link">
                Google Sheets - Forms - Gmail Integration
              </a>
            </h2>
            <p>
              -Customers fill out a google form that is linked to a Google Sheet.<br>
              </br>
              -Created a Scenario to go through each row in the sheet and automatically send a personalized email regarding their submission.
            </p>
          </section>

          {/* ---- Section 4 ---- */}
          <section id="phantombuster" className="automation-role">
            <img src={phantombusterImg} alt="Phantombuster" className="automation-logo" />
            <h2>
              <a href="#phantombuster" className="automation-link">
                Phantombuster - Iterator - Google Sheets
              </a>
            </h2>
            <p>
              -Iterates through a Phantombuster report.
              <br></br>
              -uploads specific leads to a Google Sheet based on client requirements.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}

export default Automations;