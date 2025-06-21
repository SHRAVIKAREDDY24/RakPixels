// src/App.js
import React from "react";
import { motion } from "framer-motion";
import profile from "./assets/profile.png";
import jobBoardImg from "./assets/projects/jobboard.png";
import tourismImg from "./assets/projects/tourism.png";
import portfolioImg from "./assets/projects/portfolio.png";
import "./index.css";

// Animation for letter-by-letter heading
const letterVariant = {
  hidden: { opacity: 0, y: -20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
    },
  }),
};

const headingText = "WELCOME TO MY PORTFOLIO";

function App() {
  return (
    <div className="font-sans bg-gradient-to-b from-[#0f172a] to-[#0f172a] text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-[#0f172a] z-50 shadow">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <ul className="flex space-x-6 text-sm md:text-base">
            <li><a href="#home" className="hover:text-blue-400">Home</a></li>
            <li><a href="#aboutme" className="hover:text-blue-400">About</a></li>
            <li><a href="#skills" className="hover:text-blue-400">Skills</a></li>
            <li><a href="#projects" className="hover:text-blue-400">Projects</a></li>
            <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Home Section */}
      <motion.section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-24"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Letter-by-letter gradient heading */}
        <motion.h1
          className="text-4xl md:text-6xl font-bold font-sans mb-4 bg-gradient-to-r from-blue-500 via-gray-400 to-green-400 bg-clip-text text-transparent flex flex-wrap justify-center"
          initial="hidden"
          animate="visible"
        >
          {headingText.split("").map((char, index) => (
            <motion.span
              key={index}
              custom={index}
              variants={letterVariant}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-2xl md:text-4xl font-semibold mb-1 bg-gradient-to-r from-green-400 via-blue-400 to-green-500 bg-clip-text text-transparent"
        >
          Hello, I'm Shravika
        </motion.h2>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-2xl md:text-4xl font-semibold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent"
        >
          And I'm a Developer
        </motion.h2>
      </motion.section>

      {/* About Section */}
      <motion.section
        id="aboutme"
        className="min-h-screen flex flex-col items-center justify-center px-4 py-16 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-2xl font-bold mb-6 border-b-2 border-blue-500 inline-block">About Me</h3>
        <img
          src={profile}
          alt="Profile"
          className="w-60 h-60 rounded-full mb-4 shadow-md object-cover"
        />

        <motion.h2
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl md:text-4xl font-semibold mb-4 text-white"
        >
          Hi, I'm Shravika
        </motion.h2>

        <p className="text-gray-300 text-base max-w-3xl text-justify leading-relaxed">
          I’m a passionate and detail-oriented Full Stack Developer with a strong foundation in web development, problem-solving, and collaborative teamwork. I hold a Bachelor's degree in Information Technology from Vidya Jyothi Institute of Technology. My skill set spans React.js, Tailwind CSS, JavaScript, Node.js, Express.js, MySQL, RESTful APIs, Git, Postman, and Netlify. I enjoy transforming ideas into real-world applications with clean, efficient code and user-friendly design. This portfolio highlights select projects that demonstrate my capabilities across both frontend and backend development.
        </p>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        id="skills"
        className="max-w-4xl mx-auto py-16 px-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-2xl font-bold mb-6 border-b-2 border-blue-500 inline-block">Skills</h3>

        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4 mt-6">
          {[
            "Java", "HTML", "CSS", "JavaScript",
            "Reactjs", "Tailwind CSS", "Nodejs",
            "API Integration", "SQL", "PostgreSQL", "Git"
          ].map((skill, index) => (
            <li
              key={index}
              className="bg-purple-800 text-gray-300 text-center py-3 px-4 rounded-lg shadow hover:shadow-lg transition duration-300"
            >
              {skill}
            </li>
          ))}
        </ul>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        id="projects"
        className="max-w-5xl mx-auto py-16 px-4"
        initial={{ x: -60, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-2xl font-bold mb-6 border-b-2 border-blue-500 inline-block">Projects</h3>

        <div className="space-y-6 mt-6">
         <a 
  href="https://shravikaportfolio.netlify.app/" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <motion.div
    className="bg-[#1e293b] p-6 rounded-lg shadow hover:shadow-lg transition"
    whileHover={{ scale: 1.03 }}
  >
    <img 
      src={portfolioImg} 
      alt="Portfolio Website" 
      className="w-full h-48 object-cover rounded-md mb-4" 
    />
    <h4 className="text-xl font-semibold mb-1">Portfolio Website</h4>
    <p className="text-gray-300">
      A personal portfolio built with React and Tailwind CSS to showcase my work.
    </p>
  </motion.div>
</a>


          <a 
  href="https://eclectic-sundae-1c671b.netlify.app" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <motion.div
    className="bg-[#1e293b] p-6 rounded-lg shadow hover:shadow-lg transition"
    whileHover={{ scale: 1.03 }}
  >
    <img 
      src={jobBoardImg} 
      alt="Job Board" 
      className="w-full h-48 object-cover rounded-md mb-4" 
    />
    <h4 className="text-xl font-semibold mb-1">Job Board</h4>
    <p className="text-gray-300">
      A modern job board app using full-stack integration for recruiters and candidates.
    </p>
  </motion.div>
</a>


          <motion.div
            className="bg-[#1e293b] p-6 rounded-lg shadow hover:shadow-lg transition"
            whileHover={{ scale: 1.03 }}
          >
            <img src={tourismImg} alt="Tourism Project" className="w-full h-48 object-cover rounded-md mb-4" />
            <h4 className="text-xl font-semibold mb-1">Expedia (The Destination Hub)</h4>
            <p className="text-gray-300">A visually engaging tourism website showcasing destinations and attractions.</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="max-w-5xl mx-auto py-16 px-4 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h3 className="text-2xl font-bold mb-6 border-b-2 border-blue-500 inline-block">Contact</h3>
        <p className="text-gray-300 mb-4">Want to collaborate or have a question?</p>
        <ul className="space-y-2 text-gray-300">
          <li>Email: <a href="mailto:ravulashravika24@gmail.com" className="text-blue-400 hover:underline">ravulashravika24@gmail.com</a></li>
          <li>LinkedIn: <a href="https://www.linkedin.com/in/ravula-shravika-reddy-666a77248" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">linkedin.com/in/shravika</a></li>
          <li>GitHub: <a href="https://github.com/SHRAVIKAREDDY24" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">github.com/shravika</a></li>
        </ul>
      </motion.section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 text-sm">
        © 2025 Shravika — Developer
      </footer>
    </div>
  );
}

export default App;













