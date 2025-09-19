// components/About.js
import React from 'react';
import { FloatingElements, SectionTitle } from './shared/index';

const About = ({ data, isVisible }) => {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden pt-28"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-gray-50 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-gray-50 rounded-full blur-3xl opacity-20 animate-pulse delay-1000" />
      </div>
      <FloatingElements />

      <div className="relative z-10 max-w-6xl mx-auto px-8 lg:px-16">
        <SectionTitle isVisible={isVisible}>{data.title}</SectionTitle>

        <div className="max-w-4xl mx-auto">
          <div
            className={`relative group mb-12 transition-all duration-1000 delay-200 transform ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="absolute inset-0 bg-gray-900 rounded-lg transform scale-105 opacity-0 group-hover:opacity-5 transition-all duration-700 ease-out" />

            <div className="relative bg-white border border-gray-100 rounded-lg p-12 lg:p-16 shadow-sm hover:shadow-xl transition-all duration-700 group-hover:border-gray-200">
              <div className="absolute top-8 left-8 text-6xl text-gray-200 font-serif leading-none">
                "
              </div>

              <div className="relative z-10 text-center">
                <p
                  className="text-xl lg:text-2xl leading-relaxed text-gray-900 font-light mb-8"
                  style={{ lineHeight: '1.7' }}
                >
                  {data.mainText.split(data.highlights[0]).map((part, index) =>
                    index === 0 ? (
                      <span key={index}>{part}</span>
                    ) : (
                      <span key={index}>
                        <span className="font-medium text-black border-b border-gray-300">
                          {data.highlights[0]}
                        </span>
                        {part}
                      </span>
                    )
                  )}
                </p>

                <div className="w-16 h-px bg-gray-300 mx-auto mb-8" />

                <p className="text-lg lg:text-xl leading-relaxed text-gray-700 font-light">
                  {data.subText.split(data.highlights[1]).map((part, index) =>
                    index === 0 ? (
                      <span key={index}>{part}</span>
                    ) : (
                      <span key={index}>
                        <span className="font-medium text-black">
                          {data.highlights[1]}
                        </span>
                        {part}
                      </span>
                    )
                  )}
                </p>
              </div>
            </div>
          </div>

          <div
            className={`text-center my-20 transition-all duration-1000 delay-400 transform ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="w-2 h-2 bg-black rounded-full mx-auto opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
