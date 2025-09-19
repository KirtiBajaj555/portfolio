// components/Projects.js
import React from "react";
import { FloatingElements, SectionTitle } from "./shared/index";

const Projects = ({ data, isVisible }) => {
  return (
    <section
      id="projects"
      className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden"
    >
      <FloatingElements />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        <SectionTitle isVisible={isVisible}>{data.title}</SectionTitle>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 mt-10">
          {data.items.map((project, index) => (
            <div
              key={project.id}
              className={`transition-all duration-1000 transform ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${180 * index}ms` }}
            >
              <div className="group relative flex flex-col h-[480px]">
                <div className="bg-white border border-gray-200/70 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-700 hover:-translate-y-1 flex flex-col overflow-hidden h-full">
                  
                  {/* Title + Tech */}
                  <div className="px-6 pt-6">
                    <h3 className="text-2xl font-serif font-semibold text-gray-900 tracking-wide mb-3">
                      {project.title}
                    </h3>

                    {project.tech && (
                      <p className="text-sm text-gray-500 mb-2 italic">
                        {project.tech}
                      </p>
                    )}
                  </div>

                  {/* Scrollable Description */}
                  <div className="flex-1 overflow-y-auto px-6 pb-4 custom-scrollbar">
                    {project.description && (
                      <p className="text-gray-700 font-light leading-relaxed mb-3 text-base">
                        {project.description}
                      </p>
                    )}

                    {project.details && (
                      <ul className="list-disc list-inside text-gray-700 text-sm font-light space-y-2 text-left">
                        {project.details.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Footer Links */}
                  <div className="px-6 py-4 border-t border-gray-100 flex space-x-6">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium tracking-wide text-gray-800 hover:text-black transition-colors duration-300"
                      >
                        ↗ Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium tracking-wide text-gray-800 hover:text-black transition-colors duration-300"
                      >
                        ⎇ GitHub
                      </a>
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

export default Projects;
