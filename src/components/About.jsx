import React from 'react';
import { Terminal, Database, GitBranch, Cpu, Award, Code2, Quote } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function About() {
  const { bio } = portfolioData.about;

  return (
    <section id="about" className="section">
      <style>{`
        .summary-wrapper {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 4rem;
          align-items: center;
        }

        /* Left Side: Visual Stats Hub */
        .summary-visual-hub {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          padding: 2rem 0;
        }

        .summary-glow-ring {
          position: absolute;
          width: 320px;
          height: 320px;
          background: radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 65%);
          filter: blur(20px);
          pointer-events: none;
          z-index: 0;
        }

        .summary-center-icon {
          width: 90px;
          height: 90px;
          background: var(--accent-gradient);
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          box-shadow: 0 10px 30px rgba(139, 92, 246, 0.35);
          margin-bottom: 2rem;
          z-index: 1;
          animation: slow-float 4s ease-in-out infinite;
        }

        @keyframes slow-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .floating-stats-row {
          display: flex;
          gap: 1.25rem;
          width: 100%;
          justify-content: center;
          z-index: 1;
        }

        .floating-stat-card {
          flex: 1;
          max-width: 150px;
          background: var(--bg-secondary);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.25rem;
          text-align: center;
          box-shadow: var(--shadow-md);
          transition: border-color var(--transition-fast);
        }

        .floating-stat-card:hover {
          border-color: var(--accent);
        }

        .floating-stat-val {
          font-family: var(--font-mono);
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 0.15rem;
        }

        .floating-stat-label {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        /* Right Side: Structured Content */
        .summary-body {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .summary-quote-box {
          border: 1px solid rgba(139, 92, 246, 0.25);
          background: rgba(139, 92, 246, 0.02);
          border-radius: var(--radius-md);
          padding: 1.25rem 1.5rem;
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .summary-quote-icon {
          color: var(--accent-light);
          flex-shrink: 0;
          transform: translateY(2px);
        }

        .summary-quote-text {
          font-size: 0.95rem;
          font-style: italic;
          color: var(--text-primary);
          line-height: 1.5;
        }

        .summary-highlights-stack {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .summary-highlight-row {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .square-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          flex-shrink: 0;
        }

        .square-icon-box.green {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
        }

        .square-icon-box.blue {
          background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
          box-shadow: 0 4px 12px rgba(14, 165, 233, 0.2);
        }

        .square-icon-box.purple {
          background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.2);
        }

        .highlight-row-info h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.15rem;
        }

        .highlight-row-info p {
          font-size: 0.88rem;
          color: var(--text-secondary);
        }

        @media (max-width: 992px) {
          .summary-wrapper {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .summary-visual-hub {
            order: 2;
          }
        }
      `}</style>
      <div className="container">
        <h2 className="section-title">Career Summary</h2>
        <p className="section-subtitle">An overview of my academic foundation, developer approach, and key technical capabilities.</p>

        <div className="summary-wrapper">
          {/* Left Side: Visual Stats Hub */}
          <div className="summary-visual-hub">
            <div className="summary-glow-ring"></div>
            <div className="summary-center-icon">
              <Code2 size={40} />
            </div>

            <div className="floating-stats-row">
              <div className="floating-stat-card">
                <div className="floating-stat-val">3+</div>
                <div className="floating-stat-label">Projects Built</div>
              </div>
              <div className="floating-stat-card">
                <div className="floating-stat-val">5+</div>
                <div className="floating-stat-label">Certifications</div>
              </div>
            </div>
          </div>

          {/* Right Side: Structured Content */}
          <div className="summary-body">
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {bio}
            </p>

            <div className="summary-quote-box">
              <Quote size={20} className="summary-quote-icon" />
              <div className="summary-quote-text">
                Focused on delivering high-performance, maintainable code through secure programming standards and analytical database normalization.
              </div>
            </div>

            <div className="summary-highlights-stack">
              {/* Highlight 1: Java & Spring */}
              <div className="summary-highlight-row">
                <div className="square-icon-box green">
                  <Terminal size={20} />
                </div>
                <div className="highlight-row-info">
                  <h4>Core Java & Spring Boot</h4>
                  <p>Proficient in OOP principles, collections, JPA entities, and REST API controller mappings.</p>
                </div>
              </div>

              {/* Highlight 2: Frontend */}
              <div className="summary-highlight-row">
                <div className="square-icon-box blue">
                  <Cpu size={20} />
                </div>
                <div className="highlight-row-info">
                  <h4>Full Stack Integration</h4>
                  <p>Connecting React frontend views with RESTful backend servers and persistent SQL data layers.</p>
                </div>
              </div>

              {/* Highlight 3: Databases */}
              <div className="summary-highlight-row">
                <div className="square-icon-box purple">
                  <Database size={20} />
                </div>
                <div className="highlight-row-info">
                  <h4>Database Design</h4>
                  <p>Designing structured MySQL schemas, optimizing query speed, and writing joins.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
