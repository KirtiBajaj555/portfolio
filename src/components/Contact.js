// components/Contact.js
import React from 'react';
import { FloatingElements, SectionTitle } from './shared/index';

const Contact = ({ data, isVisible }) => {
  return (
    <section id="contact" className="relative min-h-screen flex items-center justify-center bg-gray-50 overflow-hidden">
      <FloatingElements />
      
      <div className="relative z-10 max-w-6xl mx-auto px-8 lg:px-16">
        <SectionTitle isVisible={isVisible}>{data.title}</SectionTitle>
        
        <div className="max-w-2xl mx-auto text-center">
          <div className={`transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            <p className="text-xl lg:text-2xl leading-relaxed text-gray-900 font-light mb-12">
              {data.subtitle.split(data.highlighted).map((part, index) => 
                index === 0 ? (
                  <span key={index}>{part}</span>
                ) : (
                  <span key={index}>
                    <span className="font-medium text-black border-b border-gray-300">
                      {data.highlighted}
                    </span>
                    {part}
                  </span>
                )
              )}
            </p>
            
            <div className="space-y-6">
              {data.methods.map((contact, index) => (
                <div key={contact.id} className="group inline-block">
                  <a 
                    href={contact.href} 
                    target={contact.href.startsWith('http') ? '_blank' : '_self'}
                    rel={contact.href.startsWith('http') ? 'noopener noreferrer' : ''}
                    className="flex items-center justify-center space-x-4 py-3 px-6 hover:bg-white rounded-lg transition-all duration-500"
                  >
                    <span className="text-sm font-medium tracking-wide text-gray-600 uppercase">
                      {contact.label}
                    </span>
                    <div className="w-8 h-px bg-gray-400 group-hover:w-12 group-hover:bg-black transition-all duration-500" />
                    <span className="text-gray-800 font-light">{contact.value}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;