import React from 'react';
import { portfolioData } from '../data/portfolio';

export default function CurrentlyLearning() {
  const { stack, text } = portfolioData.currentlyLearning;

  return (
    <section className="section" style={{ paddingBottom: '3rem' }}>
      <div className="container">
        <div className="learning-section-box">
          <h3 className="learning-title">Currently Learning</h3>
          <p className="learning-text">{text}</p>
          
          <div className="learning-badges-row">
            {stack.map((tech) => (
              <span key={tech} className="learning-badge">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
