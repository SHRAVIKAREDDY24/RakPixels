// src/components/MobileNav.js
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button onClick={() => setIsOpen(!isOpen)} className="text-2xl">
        ☰
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="absolute top-16 right-8 bg-slate-900 dark:bg-white text-white dark:text-black p-4 rounded shadow-md space-y-4 z-50"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {["Home", "About", "Projects", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="block hover:text-blue-400 dark:hover:text-blue-700"
                >
                  {item}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileNav;
