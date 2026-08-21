import React from 'react';
import { Award, ShieldCheck, Sparkles, BookOpen, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

// Select icon helper based on credential keyword
const getCertIcon = (name) => {
  const lowercaseName = name.toLowerCase();
  if (lowercaseName.includes('azure') || lowercaseName.includes('cloud')) {
    return <Layers size={22} className="cert-icon" />;
  }
  if (lowercaseName.includes('dbms') || lowercaseName.includes('database')) {
    return <ShieldCheck size={22} className="cert-icon" />;
  }
  if (lowercaseName.includes('generative ai') || lowercaseName.includes('ai')) {
    return <Sparkles size={22} className="cert-icon" />;
  }
  if (lowercaseName.includes('java')) {
    return <Award size={22} className="cert-icon" />;
  }
  return <BookOpen size={22} className="cert-icon" />;
};

export default function Achievements() {
  const { certifications } = portfolioData;

  return (
    <section id="achievements" className="section">
      <style>{`
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .cert-card-refined {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
          transition: all var(--transition-fast);
          position: relative;
        }

        .cert-card-refined:hover {
          transform: translateY(-3px);
          border-color: var(--accent-light);
          box-shadow: 0 8px 24px rgba(139, 92, 246, 0.08);
        }

        .cert-icon-wrapper {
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
          transition: all var(--transition-fast);
        }

        .cert-card-refined:hover .cert-icon-wrapper {
          background: var(--accent-gradient);
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.2);
        }

        .cert-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          flex-grow: 1;
        }

        .cert-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.4;
        }

        .cert-detail-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-top: 0.5rem;
          border-top: 1px dashed var(--border-color);
          padding-top: 0.5rem;
        }

        .cert-issuer {
          font-weight: 600;
          color: var(--accent-light);
        }

        .cert-date {
          font-weight: 550;
        }
      `}</style>
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <p className="section-subtitle">A list of completed training courses, cloud credentials, and technical specializations.</p>

        <div className="certs-grid">
          {certifications.map((cert, index) => (
            <div key={index} className="cert-card-refined">
              <div className="cert-icon-wrapper">
                {getCertIcon(cert.name)}
              </div>
              <div className="cert-info">
                <div className="cert-title">{cert.name}</div>
                <div className="cert-detail-row">
                  <span className="cert-issuer">{cert.issuer}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
