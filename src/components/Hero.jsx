import React from 'react';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

export default function Hero() {
  const { name, title, tagline, github, linkedin, email, resumeUrl } = portfolioData.personalInfo;

  return (
    <section id="home" className="section" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', paddingTop: '5rem' }}>
      <div className="glow-bg" style={{ top: '15%', left: '10%' }}></div>
      <div className="glow-bg" style={{ bottom: '15%', right: '10%' }}></div>

      <div className="container hero-wrapper">
        {/* Left Column: Hero Text */}
        <div className="hero-content">
          <div className="hero-greeting">
            Hello, I'm
          </div>
          <h1 className="hero-title">{name}</h1>
          <h2 className="hero-subtitle">{title}</h2>
          <p className="hero-text">{tagline}</p>
          
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Projects
            </a>
          </div>

          <div className="hero-socials">
            <a href={github} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${email}`} className="social-icon" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Right Column: Profile Frame Placeholder */}
        <div className="hero-visual" style={{ display: 'flex', justifyContent: 'center' }}>
          <style>{`
            .hero-avatar-frame {
              width: 280px;
              height: 280px;
              border-radius: 32px;
              background: linear-gradient(135deg, #fffdf5 0%, #fef8e2 100%);
              border: 1px solid rgba(245, 158, 11, 0.2);
              box-shadow: var(--shadow-lg), 0 0 35px rgba(245, 158, 11, 0.08);
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 4.8rem;
              font-weight: 800;
              color: var(--accent);
              letter-spacing: -0.04em;
              position: relative;
              overflow: hidden;
              transition: all var(--transition-normal);
              user-select: none;
            }
            .hero-avatar-frame:hover {
              transform: translateY(-4px) rotate(1deg);
              border-color: #f59e0b;
              box-shadow: var(--shadow-lg), 0 0 50px rgba(245, 158, 11, 0.22);
            }
            .hero-avatar-frame::before {
              content: '';
              position: absolute;
              width: 140%;
              height: 140%;
              background: radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 60%);
              pointer-events: none;
            }
          `}</style>
          <div className="hero-avatar-frame">
            MR
          </div>
        </div>
      </div>
    </section>
  );
}
