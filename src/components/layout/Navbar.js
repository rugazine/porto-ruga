import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      } 
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking on a link
  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', to: '/', type: 'router' },
    { name: 'About', to: '/about', type: 'router' },
    { name: 'Projects', to: '/projects', type: 'router' },
    { name: 'Contact', to: '/contact', type: 'router' },
  ];

  return (
    <>
      {/* Desktop Navbar - Hidden on mobile */}
      <motion.nav 
        className="hidden md:flex fixed top-4 left-0 right-0 justify-center z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div
          className={`bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl rounded-full px-6 py-3 ${
            scrolled ? 'shadow-black/20' : 'shadow-black/10'
          }`}
        >
          <div className="flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.3, 
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
              >
                <RouterLink
                  to={link.to}
                  className="text-white/80 hover:text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all duration-300 hover:bg-white/10"
                >
                  {link.name}
                </RouterLink>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.nav>

      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-black/80 backdrop-blur-xl text-white p-3 rounded-full border border-white/10 shadow-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          aria-label="Toggle mobile menu"
        >
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </motion.div>
        </motion.button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="md:hidden fixed inset-0 z-40 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Mobile Menu Content */}
            <motion.div 
              className="absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 p-6"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <div className="space-y-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + index * 0.1 }}
                  >
                    <RouterLink
                      to={link.to}
                      onClick={handleLinkClick}
                      className="block w-full text-left px-4 py-3 rounded-xl text-gray-700 hover:bg-black hover:text-white font-medium transition-all duration-300"
                    >
                      {link.name}
                    </RouterLink>
                  </motion.div>
                ))}
              </div>
              
              {/* Close button */}
              <motion.button
                onClick={() => setIsOpen(false)}
                className="mt-6 w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Close Menu
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;