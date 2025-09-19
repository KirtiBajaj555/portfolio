// components/Skills.js
import React from "react";
import { FloatingElements, SectionTitle } from "./shared/index";

const levelColors = {
  Beginner: "bg-amber-300",      // vintage mustard
  Intermediate: "bg-teal-400",   // vintage teal
  Expert: "bg-rose-400",         // dusty rose
};

const getLevel = (skill) => {
  if (skill.level) return skill.level;
  if (
    ["Python", "React", "Machine Learning", "AI", "AWS"].some((kw) =>
      skill.name.toLowerCase().includes(kw.toLowerCase())
    )
  ) {
    return "Expert";
  }
  return "Intermediate";
};

const Skills = ({ data, isVisible }) => {
  return (
    <section
      id="skills"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-stone-50 to-white overflow-hidden"
    >
      <FloatingElements />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <SectionTitle isVisible={isVisible}>{data.title}</SectionTitle>

        <div
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-1000 transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {data.categories.map((skillGroup, index) => (
            <div
              key={skillGroup.id}
              className="rounded-2xl bg-white shadow-md p-6 flex flex-col items-center text-center transition-transform duration-500 hover:shadow-lg hover:-translate-y-1"
              style={{ transitionDelay: `${200 * index}ms` }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-5">
                {skillGroup.category}
              </h3>

              <div className="space-y-4 w-full">
                {skillGroup.skills.map((skill, i) => {
                  const skillObj =
                    typeof skill === "string" ? { name: skill } : skill;
                  const level = getLevel(skillObj);

                  return (
                    <div key={skillObj.name} className="text-left">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-gray-800 font-medium text-sm">
                          {skillObj.name}
                        </span>
                        <span className="text-xs text-gray-500">{level}</span>
                      </div>
                      <div className="w-full h-2 bg-stone-200 rounded-full">
                        <div
                          className={`h-2 rounded-full ${levelColors[level]}`}
                          style={{
                            width:
                              level === "Beginner"
                                ? "40%"
                                : level === "Intermediate"
                                ? "70%"
                                : "100%",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
