import React from 'react';
import { FileText, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Resume() {
  const { resumeUrl } = portfolioData.personalInfo;

  return (
    <section id="resume" className="section" style={{ paddingTop: '2rem', paddingBottom: '3.5rem' }}>
      <div className="container">
        <div className="resume-section-box">
          <h3>Want to know more about me?</h3>
          <p>Click below to inspect my complete education, certifications, projects, and coursework history.</p>
          
          <div className="resume-buttons-row">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <FileText size={16} /> View Resume
            </a>
            <a
              href={resumeUrl}
              download="Meghana_Reddy_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
