import React from 'react';
import { Layers, Cpu, Database, Monitor } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const BuildIcon = ({ name, size = 28, ...props }) => {
  switch (name) {
    case 'Layers': return <Layers size={size} {...props} />;
    case 'Cpu': return <Cpu size={size} {...props} />;
    case 'Database': return <Database size={size} {...props} />;
    case 'Monitor': return <Monitor size={size} {...props} />;
    default: return <Layers size={size} {...props} />;
  }
};

export default function WhatICanBuild() {
  const items = portfolioData.whatICanBuild || [];

  return (
    <section className="section" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(139, 92, 246, 0.02) 100%)' }}>
      <div className="container">
        <h2 className="section-title">What I Can Build</h2>
        <p className="section-subtitle">Practical digital applications and backend services I can deliver.</p>

        <div className="build-grid">
          {items.map((item, index) => (
            <div key={index} className="build-card">
              <div className="build-icon-box">
                <BuildIcon name={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
