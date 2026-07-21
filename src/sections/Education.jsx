import React from 'react';
import { motion } from 'framer-motion';
import { educationData } from '../data/portfolioData';
import { FaGraduationCap, FaCalendarAlt, FaUniversity, FaAward, FaBuilding } from 'react-icons/fa';

const Education = () => {
  return (
    <section id="education" className="section-padding bg-section-alt">
      <div className="container">
        
        {/* Redesigned section header */}
        <div className="section-title-wrapper">
          <h2 className="section-title text-gradient">Education</h2>
        </div>

        {/* 2x2 grid layout for all 4 education milestones */}
        <div className="row g-4 justify-content-center">
          {educationData.map((edu, index) => (
            <motion.div 
              key={index}
              className="col-md-6 col-lg-5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              {/* Card with left border highlight and offset shadow */}
              <div className="card card-custom card-highlight-left h-100 p-4 p-md-5 justify-content-between">
                <div>
                  <div className="d-flex align-items-center gap-3 mb-4">
                    <div 
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: '56px', height: '56px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', flexShrink: 0 }}
                    >
                      <FaGraduationCap className="text-accent fs-3" style={{ color: 'var(--color-accent)' }} />
                    </div>
                    <div>
                      <span className="badge-custom mb-1">{edu.status}</span>
                      <h3 className="h6 fw-bold text-white mb-0" style={{ fontFamily: 'var(--font-headings)' }}>{edu.degree}</h3>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-2 mb-3">
                    <FaUniversity className="text-muted mt-1" style={{ flexShrink: 0 }} />
                    <p className="text-muted fw-semibold mb-0" style={{ fontSize: '0.94rem' }}>
                      {edu.institution}
                    </p>
                  </div>

                  <div className="d-flex align-items-center gap-2 mb-3 small text-muted">
                    <FaBuilding style={{ flexShrink: 0 }} />
                    <span>Board/University: <strong className="text-light">{edu.university}</strong></span>
                  </div>

                  <div className="d-flex align-items-center gap-2 small text-muted">
                    <FaAward className="text-accent" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                    <span>Score/CGPA: <strong className="text-light">{edu.grade}</strong></span>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 mt-4 pt-3 border-top text-secondary small">
                  <FaCalendarAlt />
                  <span>{edu.duration}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
