import React from 'react';
import { skillsData } from '../data/portfolioData';
import SkillCard from '../components/SkillCard';
import { FaCode, FaServer, FaDatabase, FaTools } from 'react-icons/fa';

const Skills = () => {
  // Helper to map category header icons
  const getCategoryHeaderIcon = (categoryName) => {
    const c = categoryName.toLowerCase();
    if (c.includes('front')) return <FaCode className="text-accent fs-4" style={{ color: '#3B82F6' }} />;
    if (c.includes('back')) return <FaServer className="text-accent fs-4" style={{ color: '#10B981' }} />;
    if (c.includes('database')) return <FaDatabase className="text-accent fs-4" style={{ color: '#F59E0B' }} />;
    return <FaTools className="text-accent fs-4" style={{ color: '#EC4899' }} />;
  };

  return (
    <section id="skills" className="section-padding position-relative overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
      
      {/* Background ambient lighting */}
      <div className="position-absolute top-50 start-50 translate-middle w-100 h-100 overflow-hidden" style={{ pointerEvents: 'none', zIndex: 0, opacity: 0.25 }}>
        <div className="position-absolute rounded-circle" style={{ width: '700px', height: '700px', top: '10%', left: '15%', background: 'radial-gradient(circle, rgba(37, 99, 235, 0.35) 0%, rgba(37, 99, 235, 0) 70%)', filter: 'blur(90px)' }}></div>
        <div className="position-absolute rounded-circle" style={{ width: '500px', height: '500px', bottom: '10%', right: '15%', background: 'radial-gradient(circle, rgba(96, 165, 250, 0.25) 0%, rgba(96, 165, 250, 0) 70%)', filter: 'blur(90px)' }}></div>
      </div>

      <div className="container position-relative z-1">
        
        {/* Redesigned section title header */}
        <div className="section-title-wrapper text-center mb-5">
          <span className="badge rounded-pill px-3 py-2 text-uppercase tracking-wider fw-bold mb-3" style={{ backgroundColor: 'rgba(59, 130, 246, 0.12)', color: '#3B82F6', border: '1px solid rgba(59, 130, 246, 0.25)', fontSize: '0.8rem', letterSpacing: '1px' }}>
            Technical Expertise
          </span>
          <h2 className="section-title text-gradient display-5 fw-bold d-block">
            Skills & Technologies
          </h2>
          <p className="text-muted mt-3 fs-6" style={{ maxWidth: '640px', margin: '0 auto', lineHeight: '1.7' }}>
            A curated stack of modern frontend frameworks, backend runtimes, databases, and deployment platforms I use to build scalable web applications.
          </p>
        </div>

        {/* Categories Stack */}
        <div className="d-flex flex-column gap-5">
          {skillsData.map((categoryGroup, catIndex) => (
            <div key={catIndex} className="category-skills-wrapper">
              
              {/* Category Header Title */}
              <div className="d-flex align-items-center gap-3 mb-4 pb-2 border-bottom" style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ 
                    width: '46px', 
                    height: '46px', 
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    flexShrink: 0
                  }}
                >
                  {getCategoryHeaderIcon(categoryGroup.category)}
                </div>
                <div>
                  <h3 className="h4 fw-bold text-white mb-0" style={{ fontFamily: 'var(--font-headings)' }}>
                    {categoryGroup.category}
                  </h3>
                  {categoryGroup.description && (
                    <p className="small text-muted mb-0" style={{ fontSize: '0.88rem' }}>
                      {categoryGroup.description}
                    </p>
                  )}
                </div>
              </div>

              {/* 3–4 cards per row desktop (col-xl-3 col-lg-4 col-md-6 col-12) */}
              <div className="row g-4 justify-content-start">
                {categoryGroup.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="col-xl-3 col-lg-4 col-md-6 col-12 d-flex align-items-stretch">
                    <SkillCard skill={skill} index={skillIndex} />
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
