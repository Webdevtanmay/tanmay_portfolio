import React from 'react';
import { projectsData } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
  return (
    <section id="projects" className="section-padding bg-section-alt">
      <div className="container">
        
        {/* Redesigned section header */}
        <div className="section-title-wrapper">
          <h2 className="section-title text-gradient">Featured Projects</h2>
        </div>

        {/* Stack of full-width project cards */}
        <div className="d-flex flex-column gap-5">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
