import React from "react";
import { motion } from "framer-motion";
import profile from "./assets/myprofile.png";
import portfolio1 from "./assets/portfolio1.png";
import portfolio2 from "./assets/portfolio2.png";
import portfolio3 from "./assets/portfolio3.png";
import portfolio4 from "./assets/portfolio4.png";
import portfolio5 from "./assets/portfolio5.png";
import portfolio6 from "./assets/portfolio6.png";
import portfolio7 from "./assets/portfolio7.png";
import portfolio8 from "./assets/portfolio8.png";
import portfolio9 from "./assets/portfolio9.png";
import portfolio10 from "./assets/portfolio10.png";
import portfolio11 from "./assets/portfolio11.png";
import portfolio12 from "./assets/portfolio12.png";
import "./index.css";

const letterVariant = {
  hidden: { opacity: 0, y: -20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05 },
  }),
};

const headingText = "THE BEGINNING OF A NEW STORY";

function App() {
  const portfolioImages = [
    portfolio11, portfolio3, portfolio1, portfolio2,
    portfolio4, portfolio10, portfolio5, portfolio6,
    portfolio7, portfolio8, portfolio12, portfolio9
  ];

  return (
    <div className="font-sans bg-black text-white">

      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-black bg-opacity-90 backdrop-blur-md z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <span className="text-white font-mono italic text-xl">RAK PIXELS</span>
          <ul className="flex space-x-6 font-mono text-sm md:text-base text-gray-400">
            <li><a href="#home" className="hover:text-blue-400">Home</a></li>
            <li><a href="#about" className="hover:text-blue-400">About</a></li>
            <li><a href="#portfolio" className="hover:text-blue-400">Portfolio</a></li>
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
        <motion.h1
          initial="hidden"
          animate="visible"
          className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold max-w-3xl leading-tight text-gray-400 mb-4 justify-center flex flex-wrap"
        >
          {headingText.split("").map((char, i) => (
            <motion.span key={i} custom={i} variants={letterVariant}>
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>
      </motion.section>

      {/* About Me Section */}
      <motion.section
        id="about"
        className="min-h-screen flex flex-col md:flex-row items-center justify-center px-4 py-16 gap-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="flex justify-center"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <img
            src={profile}
            alt="Profile"
            className="w-96 h-84 shadow-lg object-cover rounded-lg"
          />
        </motion.div>

        <motion.div
          className="text-left"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.3 } } }}
        >
          <motion.h2
            className="text-xl md:text-4xl font-mono italic font-semibold mb-6 text-gray-400"
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          >
            HI, I'M RAKESH
          </motion.h2>

          <motion.p
            className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl"
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
          >
            I specialize in portraits and couple photography, creating bold and creative photographs
            that stand out with their unique style. I believe in the power of photography to capture
            the essence of special moments and preserve them forever.
            <br /><br />
            Beyond just clicking pictures, my goal is to tell stories through every frame—stories filled
            with emotion, connection, and authenticity. I strive to deliver photographs that not only
            document but also inspire and remain timeless.
          </motion.p>

          <motion.p
            className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mt-4"
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
          >
            For me, photography is not just about what you see; it’s about what you feel when you relive
            those memories through my lens.
          </motion.p>
        </motion.div>
      </motion.section>

      {/* Portfolio Section */}
      <motion.section
        id="portfolio"
        className="min-h-screen bg-black text-white px-6 py-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-3xl font-bold italic text-center mb-12 text-gray-400">
          PORTFOLIO
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {portfolioImages.map((img, index) => (
            <motion.div
              key={index}
              className="overflow-hidden rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img
                src={img}
                alt={`Portfolio ${index + 1}`}
                className="w-full h-64 object-cover"
              />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Additional Info */}
      <motion.h3
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-left text-xl md:text-xl lg:text-2xl leading-relaxed max-w-3xl mx-auto text-gray-300 px-6 font-light"
      >
        At <span className="font-semibold text-white">RAK Pixels</span>, we believe every wedding and fashion story deserves to be told with elegance, detail, and artistry. From the grand celebrations to the tiniest emotions, we capture every moment with precision and creativity. 
        <br /><br />
        With <span className="font-semibold text-white"> RAK Pixels</span>, you don’t just get pictures; you get experiences crafted to be remembered forever.
      </motion.h3>

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="max-w-5xl mx-auto py-16 px-4 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h3 className="text-2xl font-bold mb-6 border-b-2 border-gray-500 inline-block text-gray-400">Contact</h3>
        <p className="text-gray-300 mb-6">Want to collaborate or have a question?</p>
        <ul className="space-y-2 text-gray-300">
          <li>Contact - +91 7995316858</li>
          <li>Email - Pixelsrak@gmail.com</li>
          <li>Instagram - rakpixels </li>
        </ul>
      </motion.section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500">
        &copy; 2024 RAK Pixels. All rights reserved.
      </footer>
    </div>
  );
}

export default App;






