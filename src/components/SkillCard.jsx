import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiJavascript, 
  SiBootstrap, SiGit, SiGithub, SiPostman, SiVercel, SiRender
} from 'react-icons/si';
import { FaHtml5, FaCss3Alt, FaCloud } from 'react-icons/fa';

const SkillCard = ({ skill, index }) => {
  const { name, level, description } = skill;

  // Map tech name to official brand colors & icons
  const getTechIcon = (techName) => {
    const n = techName.toLowerCase().trim();
    if (n.includes('html')) return { icon: <FaHtml5 />, color: '#E34F26', bg: 'rgba(227, 79, 38, 0.12)' };
    if (n.includes('css')) return { icon: <FaCss3Alt />, color: '#1572B6', bg: 'rgba(21, 114, 182, 0.12)' };
    if (n.includes('bootstrap')) return { icon: <SiBootstrap />, color: '#7952B3', bg: 'rgba(121, 82, 179, 0.12)' };
    if (n === 'javascript' || n === 'js') return { icon: <SiJavascript />, color: '#F7DF1E', bg: 'rgba(247, 223, 30, 0.12)' };
    if (n.includes('react')) return { icon: <SiReact />, color: '#61DAFB', bg: 'rgba(97, 218, 251, 0.12)' };
    if (n.includes('node')) return { icon: <SiNodedotjs />, color: '#5FA04E', bg: 'rgba(95, 160, 78, 0.12)' };
    if (n.includes('express')) return { icon: <SiExpress />, color: '#F8FAFC', bg: 'rgba(248, 250, 252, 0.12)' };
    if (n.includes('mongo')) return { icon: <SiMongodb />, color: '#47A248', bg: 'rgba(71, 162, 72, 0.12)' };
    if (n.includes('mysql')) return { icon: <SiMysql />, color: '#4479A1', bg: 'rgba(68, 121, 161, 0.12)' };
    if (n === 'git') return { icon: <SiGit />, color: '#F05032', bg: 'rgba(240, 80, 50, 0.12)' };
    if (n.includes('github')) return { icon: <SiGithub />, color: '#FFFFFF', bg: 'rgba(255, 255, 255, 0.12)' };
    if (n.includes('postman')) return { icon: <SiPostman />, color: '#FF6C37', bg: 'rgba(255, 108, 55, 0.12)' };
    if (n.includes('vercel')) return { icon: <SiVercel />, color: '#FFFFFF', bg: 'rgba(255, 255, 255, 0.12)' };
    if (n.includes('render')) return { icon: <SiRender />, color: '#46E3B7', bg: 'rgba(70, 227, 183, 0.12)' };
    return { icon: <FaCloud />, color: '#3B82F6', bg: 'rgba(59, 130, 246, 0.12)' };
  };

  const { icon, color, bg } = getTechIcon(name);

  return (
    <motion.div 
      className="card premium-skill-card w-100 h-100 p-4 text-center d-flex flex-column align-items-center justify-content-between"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
    >
      {/* Top Part: Icon, Title & Description */}
      <div className="d-flex flex-column align-items-center w-100">
        
        {/* Large Prominent Technology Icon Box */}
        <div 
          className="skill-icon-container mb-3 d-flex align-items-center justify-content-center"
          style={{ 
            width: '68px', 
            height: '68px', 
            borderRadius: '16px',
            backgroundColor: bg,
            border: `1px solid ${color}33`,
            color: color,
            fontSize: '2.5rem',
            transition: 'all 0.35s cubic-bezier(0.25, 1, 0.5, 1)'
          }}
        >
          {icon}
        </div>

        {/* Skill Name */}
        <h4 className="h5 fw-bold text-white mb-2" style={{ fontFamily: 'var(--font-headings)', letterSpacing: '-0.3px' }}>
          {name}
        </h4>

        {/* Short Description */}
        {description && (
          <p className="small text-muted mb-3" style={{ fontSize: '0.86rem', lineHeight: '1.5', minHeight: '38px', color: '#94A3B8' }}>
            {description}
          </p>
        )}
      </div>

      {/* Bottom Part: Proficiency Bar & Percentage Tag */}
      <div className="w-100 pt-3 border-top" style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
        <div className="d-flex justify-content-between align-items-center mb-1.5">
          <span className="small text-muted fw-medium" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
            Proficiency
          </span>
          <span className="fw-bold" style={{ fontSize: '0.8rem', color: color }}>
            {level}
          </span>
        </div>

        <div className="skill-progress-bar" style={{ height: '6px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '10px', overflow: 'hidden' }}>
          <motion.div 
            className="skill-progress-fill"
            style={{ backgroundColor: color, height: '100%', borderRadius: '10px' }}
            initial={{ width: 0 }}
            whileInView={{ width: level }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default SkillCard;
