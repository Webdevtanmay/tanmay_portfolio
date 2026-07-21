import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import profilePhoto from '../assets/profile_photo.jpeg';
import { FaArrowRight, FaDownload } from 'react-icons/fa';

const Hero = () => {
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const fullRole = personalInfo.roles[roleIndex];
    const speed = isDeleting ? 45 : 90;

    const handleTyping = () => {
      if (!isDeleting && displayedRole === fullRole) {
        setTimeout(() => setIsDeleting(true), 2200);
      } else if (isDeleting && displayedRole === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
      } else {
        setDisplayedRole(
          fullRole.substring(0, isDeleting ? displayedRole.length - 1 : displayedRole.length + 1)
        );
      }
    };

    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  return (
    <section id="hero" className="position-relative section-padding d-flex align-items-center min-vh-100 overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
      
      {/* Premium ambient background blur shapes */}
      <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style={{ pointerEvents: 'none', zIndex: 0, opacity: 0.35 }}>
        <div className="position-absolute rounded-circle" style={{ width: '550px', height: '550px', top: '-120px', left: '-120px', background: 'radial-gradient(circle, rgba(37, 99, 235, 0.3) 0%, rgba(37, 99, 235, 0) 70%)', filter: 'blur(60px)' }}></div>
        <div className="position-absolute rounded-circle" style={{ width: '450px', height: '450px', bottom: '-80px', right: '-80px', background: 'radial-gradient(circle, rgba(96, 165, 250, 0.2) 0%, rgba(96, 165, 250, 0) 70%)', filter: 'blur(60px)' }}></div>
      </div>

      <div className="container position-relative z-1 mt-5 mt-lg-0">
        <div className="row align-items-center justify-content-between g-5">
          
          {/* Left Side Column */}
          <motion.div 
            className="col-lg-7 text-center text-lg-start"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Status indicator badge */}
            <div className="opportunity-badge border" style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.08)' }}>
              <span className="pulse-dot"></span>
              <span className="text-light">Available for MERN & Full Stack Roles</span>
            </div>

            <h1 className="display-2 fw-extrabold mb-3 text-white" style={{ lineHeight: '1.12', fontFamily: 'var(--font-headings)' }}>
              Hi, I'm <br />
              <span className="text-gradient" style={{ background: 'linear-gradient(135deg, #60A5FA 0%, #2563EB 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {personalInfo.name}
              </span>
            </h1>
            
            {/* Typing animation roles switcher */}
            <div className="role-text-container d-flex align-items-center justify-content-center justify-content-lg-start my-3" style={{ minHeight: '52px' }}>
              <span className="fw-semibold text-muted me-2 fs-3" style={{ fontFamily: 'var(--font-headings)' }}>I am a</span>
              <span className="role-text" style={{ fontSize: '1.9rem', fontWeight: '700', color: 'var(--color-accent)' }}>
                {displayedRole}
                <span className="cursor-blink" style={{ color: 'var(--color-accent)' }}>|</span>
              </span>
            </div>

            {/* Tagline */}
            <p className="lead fw-semibold mb-4" style={{ color: '#F8FAFC', fontSize: '1.15rem', lineHeight: '1.6', maxWidth: '640px' }}>
              {personalInfo.tagline}
            </p>
            
            {/* Full Description */}
            <p className="text-muted mb-5" style={{ lineHeight: '1.85', fontSize: '1rem', fontWeight: '400', maxWidth: '620px' }}>
              {personalInfo.description}
            </p>
            
            {/* Buttons */}
            <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-3">
              <a href="#projects" className="btn btn-primary-custom d-inline-flex align-items-center justify-content-center gap-2">
                View Projects <FaArrowRight style={{ fontSize: '0.85rem' }} />
              </a>
              <a href={personalInfo.resumeUrl} download="Tanmay_Ajinath_Bodkhe_Resume.pdf" className="btn btn-outline-custom d-inline-flex align-items-center justify-content-center gap-2">
                Download Resume <FaDownload style={{ fontSize: '0.85rem' }} />
              </a>
            </div>
          </motion.div>

          {/* Right Side Column: Floating circular avatar with blue gradient ring & glass backdrop */}
          <motion.div 
            className="col-lg-5 col-xl-5 text-center d-flex align-items-center justify-content-center mt-5 mt-lg-0"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          >
            <div className="position-relative d-inline-block w-100" style={{ maxWidth: '380px' }}>
              {/* Glassmorphic card frame */}
              <div className="hero-glass-backdrop floating-avatar">
                
                {/* Subtle glow circle behind ring */}
                <div 
                  className="position-absolute top-50 start-50 translate-middle rounded-circle"
                  style={{ width: '110%', height: '110%', background: 'radial-gradient(circle, rgba(37, 99, 235, 0.25) 0%, rgba(96, 165, 250, 0.02) 70%)', filter: 'blur(30px)', pointerEvents: 'none' }}
                ></div>

                {/* Circular profile image container with gradient ring */}
                <div className="hero-profile-gradient-ring">
                  <div className="hero-profile-gradient-wrapper">
                    <img 
                      src={profilePhoto} 
                      alt={personalInfo.name} 
                      className="hero-profile-gradient-img"
                    />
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

export default Hero;
