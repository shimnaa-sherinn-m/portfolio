import React from "react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "Restaurant Website",
    description: "A full-stack restaurant website with menu display, reservation forms, and responsive design.",
    tech: "HTML, CSS, JavaScript, React, Node.js",
    image: "/projects/restaurant.png",
    demo: "https://restaurant-demo.com",
    code: "https://github.com/shimnaa-sherinn-m/restaurent-complete-project.git",
  },
  {
    title: "Gym Website",
    description: "A modern gym website with membership plans, trainer profiles, and class schedules.",
    tech: "React, Tailwind CSS, JavaScript",
    image: "/projects/gym.png",
    demo: "https://gym-demo.com",
    code: "https://github.com/shimnaa-sherinn-m/gym.git",
  },
  {
    title: "Matrimony Website",
    description: "A matrimonial site with user registration, profile creation, search, and responsive design.",
    tech: "MERN Stack, Tailwind CSS",
    image: "/projects/matrimony.png",
    demo: "https://matrimony-demo.com",
    code: "https://github.com/shimnaa-sherinn-m/matrimony.git",
  },
  {
    title: "Audi Website",
    description: "A car showcase website with models, gallery, and responsive design for automotive enthusiasts.",
    tech: "React, Tailwind CSS, JavaScript",
    image: "/projects/audi.png",
    demo: "https://audi-demo.com",
    code: "https://github.com/shimnaa-sherinn-m/audi-projectcomplete.git",
  },
  {
    title: "To-Do App",
    description: "A productivity app to add, edit, and delete tasks with dynamic UI and local storage support.",
    tech: "React, JavaScript, Tailwind CSS",
    image: "/projects/todo.png",
    demo: "https://todo-demo.com",
    code: "https://github.com/shimnaa-sherinn-m/javascript-project.git",
  },
  {
    title: "Coffee Shop Website",
    description: "A responsive website for a coffee shop with menu, about, and contact sections.",
    tech: "HTML, CSS, JavaScript, React",
    image: "/projects/coffeeshop.png",
    demo: "https://coffeeshop-demo.com",
    code: "https://github.com/shimnaa-sherinn-m/react-pro.git",
  },
  {
    title: "Odin Projects Clone",
    description: "A website inspired by Odin Projects with responsive layouts and interactive features.",
    tech: "HTML, CSS, JavaScript, React",
    image: "/projects/odin.png",
    demo: "https://odin-demo.com",
    code: "https://github.com/shimnaa-sherinn-m/odin-project-new.git",
  },
];

function Projects() {
  return (
    <section className="min-h-screen pt-24 bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
      
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="text-indigo-400">Projects</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg">
            Here are some of the web applications I have built. Click on "Live Demo" to see them in action or "GitHub" to check the source code.
          </p>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 sm:h-56 object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{project.description}</p>
                <p className="text-gray-300 text-xs mb-4">Tech: {project.tech}</p>
                <div className="flex gap-3">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-3 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-center rounded-lg shadow-md transition duration-300"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-3 py-2 border border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white text-center rounded-lg transition duration-300"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      
        <div className="text-center mt-16">
          <p className="text-gray-300 mb-4">Want to collaborate or hire me?</p>
          <Link
            to="/contact"
            className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg shadow-md transition duration-300"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Projects;
