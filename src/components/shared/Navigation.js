// components/shared/Navigation.js
import React from "react";

export const Navigation = ({ navigation, activeSection }) => (
  <nav className="fixed top-0 left-1/2 -translate-x-1/2 z-50 p-6">
    <div className="bg-white/90 backdrop-blur-md border border-gray-100 rounded-full px-8 py-3 shadow-sm">
      <div className="flex space-x-6">
        {navigation.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`text-sm font-medium tracking-wide transition-colors duration-300 capitalize ${
              activeSection === section.id
                ? "text-black"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {section.label}
          </a>
        ))}
      </div>
    </div>
  </nav>
);
