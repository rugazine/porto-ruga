import React from 'react';
import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const navLinks = [
    { name: 'home', to: '/', type: 'router' },
    { name: 'about', to: '/about', type: 'router' },
    { name: 'projects', to: '/projects', type: 'router' },
    { name: 'contact', to: '/contact', type: 'router' },
  ];

  return (
    <footer className="bg-gray-50 text-gray-600">
      {/* Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          {/* Copyright */}
          <p className="text-sm text-gray-600">
            © {currentYear} Ruga Zinedine Airinka
          </p>
          
          {/* Navigation Links */}
          <div className="flex space-x-6">
            {navLinks.map((link, index) => (
              <div key={index}>
                <RouterLink
                  to={link.to}
                  className="text-sm text-gray-600 hover:text-gray-800 transition-colors duration-300"
                >
                  {link.name}
                </RouterLink>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;