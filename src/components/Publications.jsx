import React from 'react';
import { BookOpen, Award, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Publications() {
  const { publications } = portfolioData;

  return (
    <section id="publications" className="section">
      <style>{`
        .pub-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .pub-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.75rem;
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
          transition: all var(--transition-fast);
          position: relative;
        }

        .pub-card:hover {
          transform: translateY(-2px);
          border-color: var(--accent-light);
          box-shadow: var(--shadow-md), 0 0 20px rgba(139, 92, 246, 0.05);
        }

        .pub-icon-container {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(139, 92, 246, 0.08);
          border: 1px solid rgba(139, 92, 246, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-light);
          flex-shrink: 0;
        }

        .pub-content {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex-grow: 1;
        }

        .pub-badge {
          align-self: flex-start;
          font-size: 0.72rem;
          font-weight: 700;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          background: rgba(139, 92, 246, 0.15);
          color: var(--accent-light);
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-sm);
        }

        .pub-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.4;
        }

        .pub-journal {
          font-size: 0.9rem;
          color: var(--text-secondary);
          font-weight: 550;
        }

        .pub-meta-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          color: var(--text-muted);
          margin-top: 0.25rem;
          border-top: 1px dashed var(--border-color);
          padding-top: 0.5rem;
        }
      `}</style>
      <div className="container">
        <h2 className="section-title">Research & Publications</h2>
        <p className="section-subtitle">Academic papers and presentations published in international journals and state-level forums.</p>

        <div className="pub-grid">
          {publications.map((pub, index) => (
            <div key={index} className="pub-card">
              <div className="pub-icon-container">
                <BookOpen size={22} />
              </div>
              <div className="pub-content">
                <span className="pub-badge">{pub.type}</span>
                <h3 className="pub-title">“{pub.title}”</h3>
                <div className="pub-journal">{pub.journal}</div>
                <div className="pub-meta-row">
                  <CheckCircle size={12} style={{ color: 'var(--accent-light)' }} />
                  <span>{pub.meta}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
