import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaCheck } from 'react-icons/fa';

const TimelineItem = ({ item }) => {
  const { type, role, company, duration, description, responsibilities } = item;

  // Select icon based on timeline event type
  const getTimelineIcon = (type) => {
    switch (type) {
      case 'education':
        return <FaGraduationCap className="text-white" />;
      case 'internship':
      default:
        return <FaBriefcase className="text-white" />;
    }
  };

  return (
    <div className="timeline-item-wrapper">
      {/* Icon node wrapper with pulsing border rings */}
      <div 
        className="timeline-dot d-flex align-items-center justify-content-center"
        style={{
          width: '38px',
          height: '38px',
          left: '-46px',
          top: '4px',
          backgroundColor: 'var(--color-accent)',
          borderColor: 'var(--bg-primary)',
          borderWidth: '3px',
          borderStyle: 'solid',
          boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.15)'
        }}
      >
        {getTimelineIcon(type)}
      </div>
      
      <motion.div 
        className="card card-custom p-4 p-md-5 w-100 shadow"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <span className="timeline-date fs-6 mb-2 d-inline-block" style={{ color: 'var(--color-accent)', fontWeight: '600' }}>{duration}</span>
        <h4 className="h3 fw-bold text-white mb-2" style={{ fontFamily: 'var(--font-headings)' }}>{role}</h4>
        <h5 className="h5 mb-4 fw-semibold" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-headings)' }}>{company}</h5>
        
        {responsibilities && responsibilities.length > 0 ? (
          <div className="d-flex flex-column gap-3">
            {responsibilities.map((resp, idx) => (
              <div key={idx} className="d-flex align-items-start gap-2.5">
                <FaCheck className="mt-1" style={{ color: 'var(--color-accent)', fontSize: '0.85rem', flexShrink: 0 }} />
                <span className="text-muted" style={{ fontSize: '1.02rem', lineHeight: '1.75' }}>{resp}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted mb-0" style={{ fontSize: '1.02rem', lineHeight: '1.75' }}>
            {description}
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default TimelineItem;
