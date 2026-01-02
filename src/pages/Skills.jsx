
import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDatabase } from "react-icons/fa";

function Skills() {
  const skills = [
    { name: "HTML", level: 90, icon: <FaHtml5 className="text-orange-500 w-8 h-8 mx-auto mb-2" /> },
    { name: "CSS", level: 85, icon: <FaCss3Alt className="text-blue-500 w-8 h-8 mx-auto mb-2" /> },
    { name: "JavaScript", level: 80, icon: <FaJs className="text-yellow-400 w-8 h-8 mx-auto mb-2" /> },
    { name: "React", level: 75, icon: <FaReact className="text-cyan-400 w-8 h-8 mx-auto mb-2" /> },
    { name: "Node.js", level: 70, icon: <FaNodeJs className="text-green-500 w-8 h-8 mx-auto mb-2" /> },
    { name: "MongoDB", level: 65, icon: <FaDatabase className="text-green-400 w-8 h-8 mx-auto mb-2" /> },
  ];

  return (
    <section className="min-h-screen pt-24 bg-gray-900 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

      
        <div className="text-center mb-12 animate-slideUp">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            My Skills
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Technologies and tools I use to build modern and scalable web
            applications.
          </p>
        </div>

       
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-800 border border-gray-700 rounded-xl p-6 text-center
                         hover:border-indigo-500 hover:shadow-lg hover:scale-105 transition duration-300 animate-fadeIn"
            >
             
              {skill.icon}

             
              <h3 className="text-lg font-semibold text-white mb-2">{skill.name}</h3>

             
              <div className="w-full bg-gray-700 rounded-full h-3 mt-2 overflow-hidden">
                <div
                  className="bg-indigo-500 h-3 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>

              
              <span className="text-sm text-gray-300 mt-1 block">{skill.level}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

