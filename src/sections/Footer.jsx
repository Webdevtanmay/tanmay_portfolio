import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { FaLinkedin, FaGithub, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <motion.footer 
      className="border-top py-5"
      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="container text-center text-md-start">
        <div className="row g-4 justify-content-between">
          
          {/* Left Side: Brand & Description */}
          <div className="col-md-5 col-lg-4">
            <h3 className="h4 fw-bold text-white mb-2" style={{ fontFamily: 'var(--font-headings)', letterSpacing: '-0.5px' }}>
              {personalInfo.name}
            </h3>
            <p className="text-accent small fw-semibold mb-3" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-headings)', fontSize: '0.85rem' }}>
              Frontend Developer | MERN Stack Developer
            </p>
            <p className="text-muted small mb-0" style={{ lineHeight: '1.7', fontSize: '0.92rem' }}>
              Thank you for visiting my portfolio. Feel free to connect with me for opportunities, collaborations, or discussions.
            </p>
          </div>

          {/* Middle Section: Quick Links */}
          <div className="col-md-3 col-lg-2">
            <h4 className="h6 fw-bold text-uppercase tracking-wider text-white mb-3" style={{ fontFamily: 'var(--font-headings)', fontSize: '0.8rem' }}>
              Quick Links
            </h4>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li>
                <a href="#hero" className="text-muted text-decoration-none nav-link-hover" style={{ transition: 'var(--transition-smooth)' }}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted text-decoration-none nav-link-hover" style={{ transition: 'var(--transition-smooth)' }}>
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="text-muted text-decoration-none nav-link-hover" style={{ transition: 'var(--transition-smooth)' }}>
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="text-muted text-decoration-none nav-link-hover" style={{ transition: 'var(--transition-smooth)' }}>
                  Projects
                </a>
              </li>
              <li>
                <a href="#experience" className="text-muted text-decoration-none nav-link-hover" style={{ transition: 'var(--transition-smooth)' }}>
                  Experience
                </a>
              </li>
              <li>
                <a href="#education" className="text-muted text-decoration-none nav-link-hover" style={{ transition: 'var(--transition-smooth)' }}>
                  Education
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted text-decoration-none nav-link-hover" style={{ transition: 'var(--transition-smooth)' }}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Right Section: Contact Information & Socials */}
          <div className="col-md-4 col-lg-4">
            <h4 className="h6 fw-bold text-uppercase tracking-wider text-white mb-3" style={{ fontFamily: 'var(--font-headings)', fontSize: '0.8rem' }}>
              Contact Information
            </h4>
            <div className="d-flex flex-column gap-2.5 small text-muted mb-4">
              <div className="d-flex align-items-center gap-2 justify-content-center justify-content-md-start">
                <FaMapMarkerAlt className="text-accent" style={{ color: 'var(--color-accent)' }} />
                <span>Pune, Maharashtra</span>
              </div>
              <div className="d-flex align-items-center gap-2 justify-content-center justify-content-md-start">
                <FaEnvelope className="text-accent" style={{ color: 'var(--color-accent)' }} />
                <a 
                  href={`mailto:${personalInfo.socials.email}`} 
                  className="text-muted text-decoration-none nav-link-hover"
                  title="Send Email"
                >
                  {personalInfo.socials.email}
                </a>
              </div>
              <div className="d-flex align-items-center gap-2 justify-content-center justify-content-md-start">
                <FaPhoneAlt className="text-accent" style={{ color: 'var(--color-accent)' }} />
                <a 
                  href={`tel:${personalInfo.socials.mobile.replace(/\s+/g, '')}`} 
                  className="text-muted text-decoration-none nav-link-hover"
                  title="Call Phone"
                >
                  {personalInfo.socials.mobile}
                </a>
              </div>
            </div>
            
            {/* Social Icons */}
            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <a 
                href={personalInfo.socials.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="GitHub Profile"
                title="GitHub Profile"
                className="btn rounded-circle border d-flex align-items-center justify-content-center social-footer-icon"
                style={{ width: '38px', height: '38px', backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)', color: '#FFFFFF', transition: 'var(--transition-smooth)' }}
              >
                <FaGithub />
              </a>
              <a 
                href={personalInfo.socials.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
                className="btn rounded-circle border d-flex align-items-center justify-content-center social-footer-icon"
                style={{ width: '38px', height: '38px', backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)', color: '#0077B5', transition: 'var(--transition-smooth)' }}
              >
                <FaLinkedin />
              </a>
              <a 
                href={`mailto:${personalInfo.socials.email}`}
                aria-label="Send Email"
                title="Send Email"
                className="btn rounded-circle border d-flex align-items-center justify-content-center social-footer-icon"
                style={{ width: '38px', height: '38px', backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)', color: 'var(--color-accent)', transition: 'var(--transition-smooth)' }}
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
          
        </div>

        {/* Light divider */}
        <hr className="my-4" style={{ borderColor: 'var(--border-color)', opacity: 0.2 }} />

        {/* Bottom Footer */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 small text-muted">
          <p className="mb-0">
            &copy; 2026 Tanmay Ajinath Bodkhe. All rights reserved.
          </p>
          <p className="mb-0" style={{ fontWeight: '500' }}>
            Designed & Developed by Tanmay Ajinath Bodkhe <FaHeart className="text-danger ms-1" style={{ fontSize: '0.85rem' }} />
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
