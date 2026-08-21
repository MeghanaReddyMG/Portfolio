import React from 'react';
import { portfolioData } from '../data/portfolio';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">A review of my academic credentials and engineering course curriculum.</p>

        <div className="edu-grid">
          {education.map((edu, index) => (
            <div key={index} className="edu-timeline-card">
              <div className="edu-sidebar">
                <span className="edu-timeline-year">{edu.year}</span>
                <span className="edu-timeline-grade">{edu.grade}</span>
              </div>
              <div className="edu-main">
                <h3 className="edu-timeline-degree">{edu.degree}</h3>
                <div className="edu-timeline-inst">{edu.institution}</div>
                {edu.coursework && (
                  <div className="edu-timeline-coursework">
                    <strong>Coursework:</strong> {edu.coursework}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
