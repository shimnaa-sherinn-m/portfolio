import React from "react";
import { Link } from "react-router-dom"; 

function Home() {
  return (
    <section className="min-h-screen pt-24 bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center px-4 sm:px-6">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

       
        <div className="flex justify-center md:justify-end animate-fadeIn order-1 md:order-2">
          <img
            src="/profile.jpg"
            alt="Shimna Sherin"
            className="w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 object-cover rounded-full border-4 border-indigo-500 shadow-xl hover:scale-105 transition duration-500"
          />
        </div>

       
        <div className="text-center md:text-left animate-slideUp order-2 md:order-1">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Hi, I'm <span className="text-indigo-400">Shimna Sherin</span>
          </h1>

          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-300 mb-4">
            MERN Stack Web Developer
          </h2>

          <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-6 max-w-xl mx-auto md:mx-0">
            I am a passionate MERN Stack Web Developer who loves building modern,
            responsive, and scalable web applications using MongoDB, Express.js,
            React, and Node.js. I focus on clean UI, smooth animations, and great
            user experience.
          </p>

        
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              to="/projects" 
              className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg shadow-md transition duration-300 text-center"
            >
              View Projects
            </Link>

            <Link
              to="/contact" 
              className="px-6 py-3 border border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white rounded-lg transition duration-300 text-center"
            >
              Contact Me
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;
