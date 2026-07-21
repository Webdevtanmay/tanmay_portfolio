import React from 'react';
import { motion } from 'framer-motion';
import { aboutData, personalInfo } from '../data/portfolioData';
import profilePhoto from '../assets/profile_photo.jpeg';
import { FaUser, FaBriefcase, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaCertificate, FaLanguage } from 'react-icons/fa';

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
        
        <div className="row g-5 align-items-center justify-content-between">
          
          {/* Left Column: Narrative paragraphs, objective, certifications, and languages */}
          <motion.div 
            className="col-lg-7 d-flex flex-column justify-content-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="h4 fw-bold text-white mb-4" style={{ fontFamily: 'var(--font-headings)' }}>
              My Professional Story
            </h3>
            
            {aboutData.paragraphs.map((p, index) => (
              <p key={index} className="text-muted mb-3" style={{ fontSize: '1.02rem', lineHeight: '1.8' }}>
                {p}
              </p>
            ))}

            {/* Career Objective callout */}
            <div className="my-4 p-4 rounded-4" style={{ backgroundColor: 'rgba(37, 99, 235, 0.05)', borderLeft: '4px solid var(--color-accent)' }}>
              <h4 className="h6 fw-bold text-primary text-uppercase tracking-wider mb-2" style={{ fontFamily: 'var(--font-headings)' }}>Career Objective</h4>
              <p className="text-muted mb-0" style={{ fontSize: '0.96rem', lineHeight: '1.65', fontStyle: 'italic' }}>
                "{aboutData.objective}"
              </p>
            </div>

            {/* Quick credentials details grid */}
            <div className="row g-3 mt-2">
              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-3 p-3 rounded-3 border" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                  <FaUser className="text-accent fs-5" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                  <div>
                    <span className="small text-muted d-block" style={{ fontSize: '0.75rem' }}>Full Name</span>
                    <span className="fw-semibold text-white" style={{ fontSize: '0.92rem' }}>{personalInfo.name}</span>
                  </div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-3 p-3 rounded-3 border" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                  <FaBriefcase className="text-accent fs-5" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                  <div>
                    <span className="small text-muted d-block" style={{ fontSize: '0.75rem' }}>Specialization</span>
                    <span className="fw-semibold text-white" style={{ fontSize: '0.92rem' }}>MERN Stack</span>
                  </div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-3 p-3 rounded-3 border" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                  <FaMapMarkerAlt className="text-accent fs-5" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                  <div>
                    <span className="small text-muted d-block" style={{ fontSize: '0.75rem' }}>Base Location</span>
                    <span className="fw-semibold text-white" style={{ fontSize: '0.92rem' }}>{personalInfo.socials.location}</span>
                  </div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-3 p-3 rounded-3 border" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                  <FaEnvelope className="text-accent fs-5" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                  <div>
                    <span className="small text-muted d-block" style={{ fontSize: '0.75rem' }}>Email Address</span>
                    <a href={`mailto:${personalInfo.socials.email}`} className="fw-semibold text-white text-decoration-none" style={{ fontSize: '0.88rem' }}>{personalInfo.socials.email}</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications and Languages in nested blocks */}
            <div className="row g-3 mt-1">
              <div className="col-sm-6">
                <div className="p-3 rounded-3 border h-100" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <FaCertificate className="text-accent" style={{ color: 'var(--color-accent)' }} />
                    <span className="fw-bold text-white small">Certifications</span>
                  </div>
                  <ul className="list-unstyled mb-0 ps-1 small text-muted">
                    {aboutData.certifications.map((cert, i) => (
                      <li key={i} className="mb-1" style={{ fontSize: '0.85rem' }}>• {cert}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="p-3 rounded-3 border h-100" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <FaLanguage className="text-accent" style={{ color: 'var(--color-accent)' }} />
                    <span className="fw-bold text-white small">Languages</span>
                  </div>
                  <div className="d-flex flex-wrap gap-1.5 pt-1">
                    {aboutData.languages.map((lang, i) => (
                      <span key={i} className="badge bg-dark text-muted border small px-2 py-1" style={{ fontSize: '0.75rem', borderColor: 'rgba(255,255,255,0.06)' }}>
                        {lang.name} ({lang.fluency})
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Profile image with blue gradient background card */}
          <motion.div 
            className="col-lg-4 text-center d-flex align-items-center justify-content-center mt-5 mt-lg-0"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div 
              className="position-relative p-4 rounded-4 shadow-lg w-100 d-flex justify-content-center align-items-center" 
              style={{ 
                background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.12) 0%, rgba(96, 165, 250, 0.03) 100%)', 
                border: '1px solid rgba(255, 255, 255, 0.08)',
                maxWidth: '360px',
                minHeight: '400px'
              }}
            >
              {/* Radial glow directly behind the photo offset frame */}
              <div 
                className="hero-photo-glow"
                style={{ width: '120%', height: '120%', background: 'radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, rgba(96, 165, 250, 0.01) 70%)' }}
              ></div>

              {/* Visual photo offset container */}
              <div className="hero-photo-container w-100">
                <div className="hero-photo-offset-bg" style={{ borderColor: 'rgba(59, 130, 246, 0.3)', backgroundColor: 'rgba(37, 99, 235, 0.05)' }}></div>
                <div className="hero-photo-wrapper" style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <img 
                    src={profilePhoto} 
                    alt={personalInfo.name} 
                    className="hero-profile-img img-fluid"
                  />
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
