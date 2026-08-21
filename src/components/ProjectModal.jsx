import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Github } from './BrandIcons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  // Add event listener to close modal on Escape key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    
    // Prevent background scrolling when modal is open
    document.body.style.overflow = 'hidden';
    
    return () => {
      window.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose} aria-label="Close details">
          <X size={20} />
        </button>

        <div className="modal-body">
          <div className="modal-header-block">
            <span className="project-tag" style={{ position: 'static', display: 'inline-block', marginBottom: '0.75rem' }}>
              {project.category}
            </span>
            <h3 className="modal-title">{project.name}</h3>
            
            <div className="modal-tech">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>

          <div className="modal-grid">
            <div>
              <h4 className="modal-section-title">The Problem</h4>
              <p className="modal-text">{project.modalDetails.problem}</p>
            </div>

            <div>
              <h4 className="modal-section-title">The Solution</h4>
              <p className="modal-text">{project.modalDetails.solution}</p>
            </div>

            <div>
              <h4 className="modal-section-title">Key Features</h4>
              <ul className="modal-bullets">
                {project.keyFeatures.map((feat, index) => (
                  <li key={index}>{feat}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="modal-section-title">Key Challenge</h4>
              <p className="modal-text">{project.modalDetails.challenges}</p>
            </div>

            <div>
              <h4 className="modal-section-title">What I Learned</h4>
              <p className="modal-text">{project.modalDetails.whatILearned}</p>
            </div>
          </div>

          <div className="modal-footer">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ flex: 1 }}>
              <Github size={18} /> View GitHub Source
            </a>
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ flex: 1 }}>
              <ExternalLink size={18} /> Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
