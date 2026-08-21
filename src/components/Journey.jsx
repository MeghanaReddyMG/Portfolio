import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolio';

export default function Journey() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="journey" className="section">
      <style>{`
        .journey-card-timeline {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease-out, transform 0.5s ease-out;
        }
        .journey-card-timeline.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">Chronological timeline of my developer milestones and learning phases.</p>

        <div className="journey-grid">
          {portfolioData.journey.map((item, index) => (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className="journey-card-timeline"
            >
              <div className="journey-card-year">{item.year}</div>
              <h3 className="journey-card-title">{item.title}</h3>
              <p className="journey-card-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
