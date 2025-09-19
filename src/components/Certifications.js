// components/Certifications.js
import React from 'react';
import { FloatingElements, SectionTitle } from './shared/index';

const Certifications = ({ data, isVisible }) => {
  return (
    <section id="certifications" className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
      <FloatingElements />
      
      <div className="relative z-10 max-w-6xl mx-auto px-8 lg:px-16">
        <SectionTitle isVisible={isVisible}>{data.title}</SectionTitle>
        
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {data.certs.map((cert, index) => (
            <div key={cert.id} className={`transition-all duration-1000 transform ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`} style={{ transitionDelay: `${150 * index}ms` }}>
              <div className="group relative">
                <div className="bg-white border border-gray-100 rounded-lg p-6 hover:shadow-lg transition-all duration-500 hover:border-gray-200 hover:-translate-y-1">
                  <h3 className="text-lg font-medium text-black mb-2">{cert.title}</h3>
                  <p className="text-gray-600 font-light mb-1">{cert.issuer}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">{cert.year}</span>
                    {cert.credentialId && (
                      <span className="text-xs text-gray-300 font-mono">
                        {cert.credentialId}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;