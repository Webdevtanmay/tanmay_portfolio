import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaPaperPlane, FaPhoneAlt } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Client-side validation check
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus({ submitting: false, success: false, error: 'Please fill in all fields.' });
      return;
    }

    setStatus({ submitting: true, success: false, error: '' });

    // Mock API Submission delay
    setTimeout(() => {
      setStatus({
        submitting: false,
        success: true,
        error: ''
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1800);
  };

  return (
    <section id="contact" className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        
        {/* Redesigned section header */}
        <div className="section-title-wrapper">
          <h2 className="section-title text-gradient">Get In Touch</h2>
        </div>

        <div className="row g-5 align-items-stretch">
          {/* Left Column: Redesigned interactive contact detail blocks */}
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="card card-custom h-100 p-4 p-md-5 justify-content-center">
              <h3 className="h4 fw-bold text-white mb-4" style={{ fontFamily: 'var(--font-headings)' }}>Contact Information</h3>
              <p className="text-muted mb-5" style={{ lineHeight: '1.8', fontSize: '0.96rem' }}>
                If you have an internship or full-time opportunity, a project collaboration idea, or just want to ask a question, feel free to use the form or reach out directly.
              </p>

              {/* Clickable Email Card */}
              <a href={`mailto:${personalInfo.socials.email}`} className="card border p-3 mb-3 contact-detail-card d-flex flex-row align-items-center gap-3" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: '46px', height: '46px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', flexShrink: 0 }}
                >
                  <FaEnvelope className="text-accent fs-5" style={{ color: 'var(--color-accent)' }} />
                </div>
                <div>
                  <span className="small text-muted d-block" style={{ fontWeight: '500' }}>Email Address</span>
                  <span className="fw-semibold text-white" style={{ fontSize: '0.94rem' }}>{personalInfo.socials.email}</span>
                </div>
              </a>

              {/* Clickable Phone Card */}
              <a href={`tel:${personalInfo.socials.mobile}`} className="card border p-3 mb-3 contact-detail-card d-flex flex-row align-items-center gap-3" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: '46px', height: '46px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', flexShrink: 0 }}
                >
                  <FaPhoneAlt className="text-accent fs-5" style={{ color: 'var(--color-accent)' }} />
                </div>
                <div>
                  <span className="small text-muted d-block" style={{ fontWeight: '500' }}>Call Phone</span>
                  <span className="fw-semibold text-white" style={{ fontSize: '0.94rem' }}>{personalInfo.socials.mobile}</span>
                </div>
              </a>

              {/* Location Detail Box */}
              <div className="card border p-3 mb-5 d-flex flex-row align-items-center gap-3" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: '46px', height: '46px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', flexShrink: 0 }}
                >
                  <FaMapMarkerAlt className="text-accent fs-5" style={{ color: 'var(--color-accent)' }} />
                </div>
                <div>
                  <span className="small text-muted d-block" style={{ fontWeight: '500' }}>Location</span>
                  <span className="fw-semibold text-white" style={{ fontSize: '0.94rem' }}>{personalInfo.socials.location}</span>
                </div>
              </div>

              <div>
                <h4 className="h6 fw-bold text-uppercase text-muted tracking-wider mb-3" style={{ fontFamily: 'var(--font-headings)' }}>Follow Me</h4>
                <div className="d-flex gap-3">
                  <a 
                    href={personalInfo.socials.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn rounded-circle border d-flex align-items-center justify-content-center"
                    style={{ width: '42px', height: '42px', backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', color: '#0077B5', transition: 'var(--transition-smooth)' }}
                  >
                    <FaLinkedin />
                  </a>
                  <a 
                    href={personalInfo.socials.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn rounded-circle border d-flex align-items-center justify-content-center"
                    style={{ width: '42px', height: '42px', backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', color: '#FFFFFF', transition: 'var(--transition-smooth)' }}
                  >
                    <FaGithub />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Redesigned form UI with expand focus states */}
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="card card-custom h-100 p-4 p-md-5">
              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="name" className="form-label small fw-bold text-white">Your Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control form-control-custom"
                      placeholder="Your Name" 
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label small fw-bold text-white">Your Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control form-control-custom"
                      placeholder="your@email.com" 
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="subject" className="form-label small fw-bold text-white">Subject</label>
                    <input 
                      type="text" 
                      id="subject" 
                      name="subject" 
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-control form-control-custom"
                      placeholder="Collaboration opportunity" 
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="message" className="form-label small fw-bold text-white">Message</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      value={formData.message}
                      onChange={handleChange}
                      rows="5" 
                      className="form-control form-control-custom"
                      placeholder="Hi Tanmay, I'd like to talk about..." 
                      required
                    ></textarea>
                  </div>

                  {status.error && (
                    <div className="col-12">
                      <div className="alert alert-danger mb-0 small" role="alert">
                        {status.error}
                      </div>
                    </div>
                  )}

                  {status.success && (
                    <div className="col-12">
                      <div className="alert alert-success mb-0 small" role="alert">
                        Thank you! Your message has been sent successfully.
                      </div>
                    </div>
                  )}

                  <div className="col-12 mt-4">
                    <button 
                      type="submit" 
                      className="btn btn-primary-custom w-100 py-3 d-flex align-items-center justify-content-center gap-2"
                      disabled={status.submitting}
                    >
                      {status.submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                          Sending message...
                        </>
                      ) : (
                        <>
                          Send Message <FaPaperPlane style={{ fontSize: '0.85rem' }} />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
