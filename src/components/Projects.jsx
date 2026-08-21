import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Github } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <style>{`
        /* Premium Card Layout Adjustments */
        .project-card-refined {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: all var(--transition-fast);
          position: relative;
        }

        .project-card-refined:hover {
          transform: translateY(-5px);
          border-color: var(--accent-light);
          box-shadow: 0 10px 30px rgba(139, 92, 246, 0.08);
        }

        .project-banner-header {
          height: 120px;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(99, 102, 241, 0.05) 100%);
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.2rem;
          user-select: none;
        }

        .project-details-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .project-title-text {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .project-summary-text {
          font-size: 0.86rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1.25rem;
          flex-grow: 1;
        }

        .front-features-list {
          list-style: none;
          padding: 0;
          margin: 0 0 1.25rem 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          border-top: 1px dashed var(--border-color);
          padding-top: 1rem;
        }

        .front-feature-item {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: var(--text-primary);
          font-weight: 550;
        }

        .front-feature-check {
          color: var(--accent-light);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .tech-chips-wrapper {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1.5rem;
        }

        .tech-chip-item {
          font-size: 0.72rem;
          font-weight: 600;
          font-family: var(--font-mono);
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-sm);
          color: var(--accent-light);
        }

        .github-btn-link {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          background: var(--accent);
          color: #ffffff;
          border: none;
          padding: 0.65rem;
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
          text-decoration: none;
        }

        .github-btn-link:hover {
          background: var(--accent-dark);
          transform: translateY(-1px);
        }
      `}</style>
      <div className="container">
        <div className="projects-header-row" style={{ marginBottom: '2.5rem' }}>
          <div>
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>A curated showcase of engineering builds, backend services, and machine learning models.</p>
          </div>
        </div>

        {/* Unified Projects Grid */}
        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <div key={project.id} className="project-card-refined">
              {/* Top Banner Area with Icon */}
              <div className="project-banner-header">
                {project.imageText.split(' ')[0]}
              </div>

              {/* Main Info */}
              <div className="project-details-body">
                <h3 className="project-title-text">{project.name}</h3>
                <p className="project-summary-text">{project.shortDesc}</p>

                {/* Key Technical Highlights displayed directly on the card face */}
                <ul className="front-features-list">
                  {project.keyFeatures.slice(0, 2).map((feat, index) => (
                    <li key={index} className="front-feature-item">
                      <CheckCircle2 size={13} className="front-feature-check" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Chips */}
                <div className="tech-chips-wrapper">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-chip-item">{tech}</span>
                  ))}
                </div>

                {/* Card Actions */}
                <div style={{ marginTop: 'auto' }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="github-btn-link"
                    aria-label="View source code on GitHub"
                  >
                    <Github size={16} /> View GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
