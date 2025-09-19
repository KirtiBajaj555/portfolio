// components/Experience.js
import React from "react";
import { FloatingElements, SectionTitle } from "./shared/index";

const Experience = ({ data, isVisible }) => {
  return (
    <section
      id="experience"
      className="relative min-h-screen flex items-center justify-center bg-gray-50 overflow-hidden"
    >
      <FloatingElements />

      <div className="relative z-10 max-w-6xl mx-auto px-8 lg:px-16">
        <SectionTitle isVisible={isVisible}>{data.title}</SectionTitle>

        <div className="max-w-4xl mx-auto">
          {data.jobs.map((job, index) => (
            <div
              key={job.id}
              className={`mb-12 transition-all duration-1000 transform ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${200 * index}ms` }}
            >
              <div className="group relative">
                <div className="bg-white border border-gray-100 rounded-lg p-8 hover:shadow-lg transition-all duration-500 hover:border-gray-200">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="text-xl font-medium text-black mb-1">
                        {job.title}
                      </h3>
                      <p className="text-gray-600 font-light">{job.company}</p>
                    </div>
                    <span className="text-sm text-gray-400 font-light tracking-wide mt-2 md:mt-0">
                      {job.period}
                    </span>
                  </div>

                  {/* Description / Responsibilities */}
                  {job.description && (
                    <p className="text-gray-700 leading-relaxed font-light mb-4">
                      {job.description}
                    </p>
                  )}
                  {job.responsibilities && (
  <ul className="list-disc list-inside text-left text-gray-700 space-y-2 font-light text-sm md:text-base">
    {job.responsibilities.map((point, i) => (
      <li key={i}>{point}</li>
    ))}
  </ul>
)}


                  <div className="absolute bottom-0 left-0 h-px bg-black w-0 group-hover:w-full transition-all duration-700" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
