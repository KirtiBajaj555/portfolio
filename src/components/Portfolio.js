// components/Portfolio.js
import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/mock';
import { Navigation } from './shared/index';
import About from './About';
import Experience from './Experience';
import Certifications from './Certifications';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';

const Portfolio = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px 0px -10% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisibleSections(prev => ({
            ...prev,
            [entry.target.id]: true
          }));
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-white">
      {/* Navigation */}
      <Navigation 
        navigation={portfolioData.navigation} 
        activeSection={activeSection} 
      />

      {/* About Section */}
      <About 
        data={portfolioData.about} 
        isVisible={visibleSections.about} 
      />

      {/* Experience Section */}
      <Experience 
        data={portfolioData.experience} 
        isVisible={visibleSections.experience} 
      />

      {/* Certifications Section */}
      <Certifications 
        data={portfolioData.certifications} 
        isVisible={visibleSections.certifications} 
      />

      {/* Skills Section */}
      <Skills 
        data={portfolioData.skills} 
        isVisible={visibleSections.skills} 
      />

      {/* Projects Section */}
      <Projects 
        data={portfolioData.projects} 
        isVisible={visibleSections.projects} 
      />

      {/* Contact Section */}
      <Contact 
        data={portfolioData.contact} 
        isVisible={visibleSections.contact} 
      />

      {/* Global Styles */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600&display=swap');
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
};

export default Portfolio;