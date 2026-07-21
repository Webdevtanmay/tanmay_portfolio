import React from 'react';
import { experienceData } from '../data/portfolioData';
import TimelineItem from '../components/TimelineItem';

const Experience = () => {
  return (
    <section id="experience" className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        
        {/* Redesigned section header */}
        <div className="section-title-wrapper">
          <h2 className="section-title text-gradient">Experience</h2>
        </div>

        <div className="timeline-container mt-5">
          {experienceData.map((item) => (
            <TimelineItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
