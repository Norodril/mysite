import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import bgImage from '../assets/backgroundimage.png';
import clickSound from '../assets/DigitalClick.mp3'; // ← import the click sound
import './ProjectsAndInvolvements.css';

function ProjectsAndInvolvements() {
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
    <div
      className="projectsAndInvolvements-page"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="projectsAndInvolvementsoverlay">
        <div className="projectAndInvolvements-container">

          {/* Back Button */}
          <button className="back-button" onClick={handleBack}>
            ← Back
          </button>

          <h1>Projects and Involvements</h1>

          <section className="project-role">
            <h2>
              <a 
                href="https://link-to-your-project.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="project-link"
              >
                The Forest Interactive – Interactive Game (Summer 2025)
              </a>
            </h2>
            <p>
              - Designed and implemented a decision-based roleplay interactive game where users determine the endings. <br />
              - Built using VSCode and implemented with Streamlit; images generated dynamically via Veo3. <br />
              - Focused on creating immersive user experience and multiple narrative paths.
            </p>
          </section>

          <section className="project-role">
            <h2>Outreach Developer – Assistive Technology Club</h2>
            <p>
              - Creating automation pipelines for mass outreach to neurologists to schedule interviews. <br />
              - Contributing to the software backend with Python to streamline data collection and communication. <br />
              - Helping founders connect with potential collaborators efficiently.
            </p>
          </section>

          <section className="project-role">
            <h2>SWE Tech Team</h2>
            <p>
              - Collaborating on tech projects to be presented to panels and reviewers. <br />
              - Working on software development, backend integration, and project deployment. <br />
              - Focused on teamwork and showcasing technical skills.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}

export default ProjectsAndInvolvements;