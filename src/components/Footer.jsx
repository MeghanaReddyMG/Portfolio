import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

export default function Footer() {
  const { name, title, github, linkedin, email } = portfolioData.personalInfo;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container footer-content">
        <button
          onClick={scrollToTop}
          className="back-to-top-btn"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>



        <div className="footer-copyright">
          © 2026 Meghana Reddy. All rights reserved.
        </div>

        <div className="footer-actions">
          <div className="footer-socials">
            <a href={github} target="_blank" rel="noopener noreferrer" className="social-icon" style={{ width: '34px', height: '34px' }} aria-label="GitHub">
              <Github size={15} />
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="social-icon" style={{ width: '34px', height: '34px' }} aria-label="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href={`mailto:${email}`} className="social-icon" style={{ width: '34px', height: '34px' }} aria-label="Email">
              <Mail size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
