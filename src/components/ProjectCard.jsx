import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaCheckCircle } from 'react-icons/fa';

// Import custom AI thumbnails
import bhartisetuThumbnail from '../assets/bhartisetu_thumbnail.png';
import clinixpayThumbnail from '../assets/clinixpay_thumbnail.png';
import ecommerceThumbnail from '../assets/ecommerce_thumbnail.png';
import newsportalThumbnail from '../assets/newsportal_thumbnail.png';

const ProjectCard = ({ project, index }) => {
  const { name, description, technologies, githubUrl, features } = project;
  const isReversed = index % 2 === 0;

  // Select image based on the project id
  const getProjectImage = (id) => {
    switch (id) {
      case 'bhartisetu': return bhartisetuThumbnail;
      case 'clinixpay': return clinixpayThumbnail;
      case 'ecommerce': return ecommerceThumbnail;
      case 'newsportal': return newsportalThumbnail;
      default: return clinixpayThumbnail;
    }
  };

  return (
    <motion.div 
      className="card card-custom card-project-hover w-100 overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <div className={`row g-0 ${isReversed ? 'flex-md-row-reverse' : ''} align-items-stretch`}>
        
        {/* Column 1: Project visual cover with hover zoom animation */}
        <div className="col-md-5 d-flex position-relative overflow-hidden" style={{ minHeight: '280px' }}>
          <img 
            src={getProjectImage(project.id)} 
            alt={name} 
            className="w-100 h-100"
            style={{ 
              objectFit: 'cover', 
              minHeight: '280px', 
              transition: 'var(--transition-smooth)',
              transformOrigin: 'center'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          />
          {/* Subtle gradient overlay to tie the card together */}
          <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to top, rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0))', pointerEvents: 'none' }}></div>
        </div>
        
        {/* Column 2: Content details */}
        <div className="col-md-7 d-flex align-items-center">
          <div className="card-body p-4 p-md-5">
            <span className="badge bg-dark text-accent border mb-2 px-3 py-1.5 fw-bold" style={{ fontSize: '0.8rem', borderRadius: '30px', borderColor: 'rgba(255,255,255,0.08) !important', color: 'var(--color-accent)' }}>
              Project #{index + 1}
            </span>
            <h4 className="card-title h3 fw-bold text-white mb-3 mt-1" style={{ fontFamily: 'var(--font-headings)' }}>{name}</h4>
            <p className="card-text text-muted mb-4" style={{ fontSize: '1rem', lineHeight: '1.75' }}>
              {description}
            </p>

            {features && features.length > 0 && (
              <div className="mb-4">
                <h5 className="fw-bold text-muted mb-3" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1.2px', fontFamily: 'var(--font-headings)' }}>
                  Key Features
                </h5>
                <div className="row g-2">
                  {features.map((feature, idx) => (
                    <div key={idx} className="col-sm-6 d-flex align-items-center gap-2">
                      <FaCheckCircle className="text-accent" style={{ fontSize: '0.88rem', color: 'var(--color-accent)', flexShrink: 0 }} />
                      <span className="text-light" style={{ fontSize: '0.9rem', fontWeight: '500' }}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="mb-5 pt-3 border-top" style={{ borderColor: 'rgba(255,255,255,0.08) !important' }}>
              <h5 className="fw-bold text-muted mb-3" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1.2px', fontFamily: 'var(--font-headings)' }}>
                Tech Stack
              </h5>
              <div className="d-flex flex-wrap">
                {technologies.map((tech, idx) => (
                  <span key={idx} className="badge-custom">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <a 
                href={githubUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary-custom d-inline-flex align-items-center justify-content-center gap-2 px-4 py-2.5"
                style={{ fontSize: '0.94rem' }}
              >
                <FaGithub className="fs-5" /> GitHub Repository
              </a>
            </div>
          </div>
        </div>
        
      </div>
    </motion.div>
  );
};

export default ProjectCard;
