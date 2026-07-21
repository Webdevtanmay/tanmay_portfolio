import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg fixed-top navbar-custom ${scrolled ? 'scrolled' : ''}`}>
      <div className="container py-2">
        <a className="navbar-brand fw-bold text-gradient fs-4" href="#hero" style={{ fontFamily: 'var(--font-headings)', letterSpacing: '-0.5px' }}>
          {personalInfo.name}
        </a>
        
        <button 
          className="navbar-toggler border-0 shadow-none bg-light" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav gap-2 mt-3 mt-lg-0 align-items-lg-center">
            <li className="nav-item">
              <a className="nav-link-custom" href="#hero">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link-custom" href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link-custom" href="#skills">Skills</a>
            </li>
            <li className="nav-item">
              <a className="nav-link-custom" href="#projects">Projects</a>
            </li>
            <li className="nav-item">
              <a className="nav-link-custom" href="#experience">Experience</a>
            </li>
            <li className="nav-item">
              <a className="nav-link-custom" href="#education">Education</a>
            </li>
            <li className="nav-item">
              <a className="nav-link-custom" href="#contact">Contact</a>
            </li>
            {/* Rounded Resume button inside header */}
            <li className="nav-item ms-lg-3">
              <a 
                href={personalInfo.resumeUrl} 
                download="Tanmay_Ajinath_Bodkhe_Resume.pdf" 
                className="btn btn-primary-custom py-2 px-4" 
                style={{ borderRadius: '30px', fontSize: '0.88rem' }}
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
