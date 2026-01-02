
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900/90 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

       
        <h1 className="text-2xl font-bold text-white">
          My Portfolio<span className="text-indigo-400"></span>
        </h1>

 
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative text-gray-300 font-medium transition duration-300
                hover:text-indigo-400
                ${isActive ? "text-indigo-400" : ""}`
              }
            >
              <span className="after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-indigo-400 after:transition-all after:duration-300 hover:after:w-full">
                {link.name}
              </span>
            </NavLink>
          ))}
        </div>

      
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative w-8 h-6 focus:outline-none"
        >
          <span
            className={`absolute h-0.5 w-full bg-white transition duration-300 ${
              isOpen ? "rotate-45 top-3" : "top-0"
            }`}
          ></span>
          <span
            className={`absolute h-0.5 w-full bg-white transition duration-300 top-3 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          ></span>
          <span
            className={`absolute h-0.5 w-full bg-white transition duration-300 ${
              isOpen ? "-rotate-45 top-3" : "top-6"
            }`}
          ></span>
        </button>
      </div>

      
      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-700 animate-slideDown">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-6 py-4 text-gray-300 hover:bg-gray-800 hover:text-indigo-400 transition
                ${isActive ? "text-indigo-400" : ""}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
