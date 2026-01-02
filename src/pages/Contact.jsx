
import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaInstagram, FaLinkedin } from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Thank you! Your message has been sent (demo).");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="min-h-screen pt-24 bg-gray-900 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

      
        <div className="text-center mb-12 animate-slideUp">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Contact Me
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            I’m always open to discussing projects, collaborations, or just a friendly hello.  
            Reach out via email, phone, or social media!
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

       
          <form
            onSubmit={handleSubmit}
            className="bg-gray-800 p-6 rounded-xl shadow-lg animate-fadeIn"
          >
            <div className="mb-4">
              <label className="block text-gray-300 mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-300 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-300 mb-1">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="5"
                className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-lg transition duration-300"
            >
              Send Message
            </button>
          </form>

          
          <div className="flex flex-col justify-center space-y-6 text-gray-300 animate-slideUp">

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-indigo-400 text-2xl" />
              <a href="mailto:shimnahamzam@gmail.com" className="hover:text-white transition">
                shimnahamzam@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-3">
              <FaPhone className="text-indigo-400 text-2xl" />
              <a href="tel:9037157523" className="hover:text-white transition">
                9037157523
              </a>
            </div>

            <div className="flex items-center gap-6 mt-4">
              <a
                href="https://www.instagram.com/shimnaa.sherinn._/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-pink-500 transition duration-300 text-3xl"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.linkedin.com/in/shimna-sherin/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-blue-500 transition duration-300 text-3xl"
              >
                <FaLinkedin />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
