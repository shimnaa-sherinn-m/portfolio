
import React from "react";
import { FaEnvelope, FaPhone, FaInstagram, FaLinkedin } from "react-icons/fa";

function About() {
  const skills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 80 },
    { name: "React", level: 75 },
    { name: "Node.js", level: 70 },
    { name: "MongoDB", level: 65 },
  ];

  return (
    <section className="min-h-screen pt-24 bg-gray-900 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

       
        <div className="flex justify-center md:justify-end animate-fadeIn">
          <img
            src="/profile.jpg"
            alt="Shimna Sherin"
            className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 object-cover rounded-full border-4 border-indigo-500 shadow-xl hover:scale-105 transition duration-500"
          />
        </div>

       
        <div className="text-center md:text-left animate-slideUp">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            About Me
          </h2>

          <p className="text-gray-300 leading-relaxed mb-6 max-w-lg mx-auto md:mx-0">
            Hi! I’m <span className="text-indigo-400">Shimna Sherin</span>, a 
            passionate MERN Stack Web Developer. I enjoy building modern, 
            responsive, and scalable web applications. I love exploring new 
            technologies, improving my skills, and delivering clean, interactive 
            user experiences.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-gray-300">
            <div className="flex justify-center md:justify-start gap-2">
              <span className="font-semibold text-indigo-400">Email:</span>
              <a href="mailto:shimnahamzam@gmail.com" className="hover:text-white transition">shimnahamzam@gmail.com</a>
            </div>
            <div className="flex justify-center md:justify-start gap-2">
              <span className="font-semibold text-indigo-400">Phone:</span>
              <a href="tel:9037157523" className="hover:text-white transition">9037157523</a>
            </div>
            <div className="flex justify-center md:justify-start gap-2">
              <span className="font-semibold text-indigo-400">Instagram:</span>
              <a href="https://www.instagram.com/shimnaa.sherinn._/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition">@shimnaa.sherinn._</a>
            </div>
            <div className="flex justify-center md:justify-start gap-2">
              <span className="font-semibold text-indigo-400">LinkedIn:</span>
              <a href="https://www.linkedin.com/in/shimna-sherin/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition">Shimna Sherin</a>
            </div>
          </div>

         
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-white mb-4">Skills</h3>
            <div className="space-y-3 max-w-md mx-auto md:mx-0">
              {skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1 text-gray-300">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div
                      className="bg-indigo-500 h-3 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/contact"
              className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg shadow-md transition duration-300 text-center"
            >
              Contact Me
            </a>
            <a
              href="/projects"
              className="px-6 py-3 border border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white rounded-lg transition duration-300 text-center"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
