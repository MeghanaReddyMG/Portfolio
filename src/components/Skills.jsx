import React from 'react';
import { Database, Terminal, Settings, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

// Skill Devicon brand logo router
const getSkillIcon = (name) => {
  const lowercase = name.toLowerCase();
  
  // Exact brand class mappings
  if (lowercase === 'java') {
    return <i className="devicon-java-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase === 'javascript') {
    return <i className="devicon-javascript-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase === 'python') {
    return <i className="devicon-python-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase === 'c') {
    return <i className="devicon-c-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase.includes('spring boot')) {
    return <i className="devicon-spring-original colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase.includes('node')) {
    return <i className="devicon-nodejs-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase.includes('html5') || lowercase === 'html') {
    return <i className="devicon-html5-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase.includes('css3') || lowercase === 'css') {
    return <i className="devicon-css3-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase.includes('react')) {
    return <i className="devicon-react-original colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase.includes('mysql')) {
    return <i className="devicon-mysql-original colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase.includes('mongodb')) {
    return <i className="devicon-mongodb-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase === 'git') {
    return <i className="devicon-git-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase === 'github') {
    return <i className="devicon-github-original" style={{ marginRight: '0.45rem', fontSize: '1rem', color: 'var(--text-primary)', display: 'inline-block' }}></i>;
  }
  if (lowercase.includes('maven')) {
    return <i className="devicon-maven-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase.includes('postman')) {
    return <i className="devicon-postman-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase.includes('vscode') || lowercase.includes('vs code')) {
    return <i className="devicon-vscode-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }
  if (lowercase.includes('eclipse')) {
    return <i className="devicon-eclipse-plain colored" style={{ marginRight: '0.45rem', fontSize: '1rem', display: 'inline-block' }}></i>;
  }

  // Conceptual Fallbacks (styled using colors matching the ecosystem)
  if (lowercase.includes('sql') && !lowercase.includes('mysql') && !lowercase.includes('no')) {
    return <Database size={13} style={{ marginRight: '0.45rem', color: '#00758f', flexShrink: 0 }} />;
  }
  if (lowercase.includes('nosql')) {
    return <Database size={13} style={{ marginRight: '0.45rem', color: '#47a248', flexShrink: 0 }} />;
  }
  if (lowercase.includes('jdbc')) {
    return <Settings size={13} style={{ marginRight: '0.45rem', color: '#e76f51', flexShrink: 0 }} />;
  }
  if (lowercase.includes('api') || lowercase.includes('rest')) {
    return <Terminal size={13} style={{ marginRight: '0.45rem', color: '#10b981', flexShrink: 0 }} />;
  }

  return <Code2 size={13} style={{ marginRight: '0.45rem', color: 'var(--accent)', flexShrink: 0 }} />;
};

export default function Skills() {
  const { skills } = portfolioData;

  const categories = [
    { key: 'languages', title: 'Languages' },
    { key: 'backend', title: 'Backend' },
    { key: 'frontend', title: 'Frontend' },
    { key: 'database', title: 'Database' },
    { key: 'tools', title: 'Tools & IDEs' }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">An overview of my core technical stack, database design capabilities, and development tools.</p>

        <div className="skills-grid">
          {categories.map((cat) => (
            <div key={cat.key} className={`skills-column ${cat.key}`}>
              <h3 className="skills-column-title">{cat.title}</h3>
              <div className="skills-badges-list">
                {(skills[cat.key] || []).map((skill, index) => (
                  <span
                    key={index}
                    className="skill-tag-refined"
                    title={skill.desc}
                    style={{ display: 'inline-flex', alignItems: 'center' }}
                  >
                    {getSkillIcon(skill.name)}
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
