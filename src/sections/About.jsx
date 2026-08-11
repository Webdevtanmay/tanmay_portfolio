import React from 'react';
import { motion } from 'framer-motion';
import { aboutData, personalInfo } from '../data/portfolioData';
import { 
  FaUser, 
  FaBriefcase, 
  FaMapMarkerAlt, 
  FaEnvelope, 
  FaCertificate, 
  FaLanguage, 
  FaCheckCircle, 
  FaCode, 
  FaQuoteLeft 
} from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="section-padding bg-section-alt" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        
        {/* Section title */}
        <div className="section-title-wrapper">
          <h2 className="section-title text-gradient" style={{ background: 'linear-gradient(135deg, #60A5FA, #2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            About Me
          </h2>
        </div>
        
        <div className="row g-4 align-items-stretch justify-content-between mt-2">
          
          {/* Left Column: Narrative paragraphs, objective, and credentials grid */}
          <motion.div 
            className="col-lg-7 d-flex flex-column justify-content-between"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="h4 fw-bold text-white mb-4" style={{ fontFamily: 'var(--font-headings)' }}>
                My Professional Story
              </h3>
              
              {aboutData.paragraphs.map((p, index) => (
                <p key={index} className="text-muted mb-3" style={{ fontSize: '1.02rem', lineHeight: '1.8' }}>
                  {p}
                </p>
              ))}

              {/* Career Objective callout */}
              <div 
                className="my-4 p-4 rounded-4 position-relative overflow-hidden" 
                style={{ 
                  backgroundColor: 'rgba(37, 99, 235, 0.06)', 
                  borderLeft: '4px solid var(--color-accent)',
                  border: '1px solid rgba(96, 165, 250, 0.12)',
                  borderLeftWidth: '4px'
                }}
              >
                <div className="d-flex align-items-center gap-2 mb-2">
                  <FaQuoteLeft className="text-accent fs-5" style={{ color: 'var(--color-accent)' }} />
                  <h4 className="h6 fw-bold text-primary text-uppercase tracking-wider mb-0" style={{ fontFamily: 'var(--font-headings)' }}>
                    Career Objective
                  </h4>
                </div>
                <p className="text-light mb-0" style={{ fontSize: '0.98rem', lineHeight: '1.7', fontStyle: 'italic' }}>
                  "{aboutData.objective}"
                </p>
              </div>
            </div>

            {/* Quick credentials details grid */}
            <div className="row g-3 mt-1">
              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-3 p-3 rounded-3 border" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'rgba(255, 255, 255, 0.08)' }}>
                  <FaUser className="text-accent fs-5" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                  <div>
                    <span className="small text-muted d-block" style={{ fontSize: '0.75rem' }}>Full Name</span>
                    <span className="fw-semibold text-white" style={{ fontSize: '0.92rem' }}>{personalInfo.name}</span>
                  </div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-3 p-3 rounded-3 border" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'rgba(255, 255, 255, 0.08)' }}>
                  <FaBriefcase className="text-accent fs-5" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                  <div>
                    <span className="small text-muted d-block" style={{ fontSize: '0.75rem' }}>Specialization</span>
                    <span className="fw-semibold text-white" style={{ fontSize: '0.92rem' }}>MERN Stack</span>
                  </div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-3 p-3 rounded-3 border" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'rgba(255, 255, 255, 0.08)' }}>
                  <FaMapMarkerAlt className="text-accent fs-5" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                  <div>
                    <span className="small text-muted d-block" style={{ fontSize: '0.75rem' }}>Base Location</span>
                    <span className="fw-semibold text-white" style={{ fontSize: '0.92rem' }}>{personalInfo.socials.location}</span>
                  </div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-3 p-3 rounded-3 border" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'rgba(255, 255, 255, 0.08)' }}>
                  <FaEnvelope className="text-accent fs-5" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                  <div>
                    <span className="small text-muted d-block" style={{ fontSize: '0.75rem' }}>Email Address</span>
                    <a href={`mailto:${personalInfo.socials.email}`} className="fw-semibold text-white text-decoration-none" style={{ fontSize: '0.88rem' }}>{personalInfo.socials.email}</a>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Certifications, Languages, and Core Capabilities Cards */}
          <motion.div 
            className="col-lg-5 d-flex flex-column gap-3 justify-content-between mt-4 mt-lg-0"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            {/* Certifications Card */}
            <div 
              className="p-4 rounded-4 border h-100 d-flex flex-column justify-content-center" 
              style={{ 
                background: 'linear-gradient(145deg, rgba(30, 41, 59, 0.6) 0%, rgba(15, 23, 42, 0.8) 100%)', 
                borderColor: 'rgba(96, 165, 250, 0.15)' 
              }}
            >
              <div className="d-flex align-items-center gap-2 mb-3">
                <FaCertificate className="text-accent fs-4" style={{ color: 'var(--color-accent)' }} />
                <h4 className="h6 fw-bold text-white mb-0" style={{ fontFamily: 'var(--font-headings)' }}>
                  Certifications
                </h4>
              </div>
              <div className="d-flex flex-column gap-2">
                {aboutData.certifications.map((cert, i) => (
                  <div key={i} className="d-flex align-items-center gap-2 text-muted" style={{ fontSize: '0.94rem' }}>
                    <FaCheckCircle className="text-success flex-shrink-0" style={{ fontSize: '0.85rem' }} />
                    <span className="text-light fw-medium">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages Card */}
            <div 
              className="p-4 rounded-4 border h-100 d-flex flex-column justify-content-center" 
              style={{ 
                background: 'linear-gradient(145deg, rgba(30, 41, 59, 0.6) 0%, rgba(15, 23, 42, 0.8) 100%)', 
                borderColor: 'rgba(96, 165, 250, 0.15)' 
              }}
            >
              <div className="d-flex align-items-center gap-2 mb-3">
                <FaLanguage className="text-accent fs-4" style={{ color: 'var(--color-accent)' }} />
                <h4 className="h6 fw-bold text-white mb-0" style={{ fontFamily: 'var(--font-headings)' }}>
                  Languages
                </h4>
              </div>
              <div className="d-flex flex-wrap gap-2">
                {aboutData.languages.map((lang, i) => (
                  <span 
                    key={i} 
                    className="badge rounded-pill px-3 py-2 border" 
                    style={{ 
                      backgroundColor: 'rgba(37, 99, 235, 0.12)', 
                      borderColor: 'rgba(96, 165, 250, 0.25)',
                      color: '#E2E8F0',
                      fontSize: '0.85rem',
                      fontWeight: '500'
                    }}
                  >
                    {lang.name} <span className="text-accent ms-1" style={{ color: '#60A5FA' }}>• {lang.fluency}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Core Capabilities Card */}
            <div 
              className="p-4 rounded-4 border h-100 d-flex flex-column justify-content-center" 
              style={{ 
                background: 'linear-gradient(145deg, rgba(30, 41, 59, 0.6) 0%, rgba(15, 23, 42, 0.8) 100%)', 
                borderColor: 'rgba(96, 165, 250, 0.15)' 
              }}
            >
              <div className="d-flex align-items-center gap-2 mb-3">
                <FaCode className="text-accent fs-4" style={{ color: 'var(--color-accent)' }} />
                <h4 className="h6 fw-bold text-white mb-0" style={{ fontFamily: 'var(--font-headings)' }}>
                  Core Focus
                </h4>
              </div>
              <div className="row g-2">
                <div className="col-6">
                  <div className="p-2.5 rounded-3 border bg-dark text-muted small text-center" style={{ borderColor: 'rgba(255,255,255,0.06)', fontSize: '0.82rem' }}>
                    Full-Stack MERN
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-2.5 rounded-3 border bg-dark text-muted small text-center" style={{ borderColor: 'rgba(255,255,255,0.06)', fontSize: '0.82rem' }}>
                    REST API Design
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-2.5 rounded-3 border bg-dark text-muted small text-center" style={{ borderColor: 'rgba(255,255,255,0.06)', fontSize: '0.82rem' }}>
                    Responsive UI/UX
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-2.5 rounded-3 border bg-dark text-muted small text-center" style={{ borderColor: 'rgba(255,255,255,0.06)', fontSize: '0.82rem' }}>
                    Clean Code Architecture
                  </div>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
