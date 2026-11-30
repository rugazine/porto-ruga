import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const ProjectCard = ({ project, index = 0, showDetailButton = true }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    // Scroll to top before navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Navigate to project detail
    navigate(`/project/${project.id}`);
  };

  return (
    <motion.div
      className="group relative bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200/50 h-full"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ 
        y: -5,
        transition: { duration: 0.3 }
      }}
    >
      {/* Hover overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
      
      {/* Image container with enhanced styling */}
      <div className="relative overflow-hidden">
        <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-gray-200 to-gray-300 group-hover:from-gray-300 group-hover:to-gray-400 transition-all duration-500">
          <div className="w-full h-full flex items-center justify-center relative">
            {/* Project image */}
            {project.image && (
              <img 
                src={project.image} 
                alt={`${project.title} project`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  console.error('Failed to load image:', project.image);
                  e.target.style.display = 'none';
                }}
              />
            )}
            
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Category badge positioned on image */}
        <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
          <span className="inline-block px-2 sm:px-3 py-1 bg-black/80 backdrop-blur-sm text-white rounded-full text-xs font-medium capitalize shadow-lg">
            {project.category}
          </span>
        </div>
      </div>
      
      {/* Content section */}
      <div className="p-4 sm:p-6 relative z-10">
        <h3 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3 group-hover:text-gray-800 transition-colors duration-300 leading-tight">
          {project.title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
          {project.description}
        </p>
        
        {/* Technologies with enhanced styling */}
        <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
          {project.technologies.map((tech, techIndex) => (
            <motion.span 
              key={techIndex} 
              className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium border border-gray-200 group-hover:bg-gray-200 group-hover:border-gray-300 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: techIndex * 0.1 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
        
        {/* Action buttons with enhanced styling */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          {showDetailButton && (
            <button 
              onClick={handleViewDetails}
              className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-black text-white rounded-xl text-xs sm:text-sm font-semibold hover:bg-gray-800 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 text-center group-hover:shadow-lg"
            >
              View Details
            </button>
          )}
          
          <motion.a 
            href={project.liveUrl}
            className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 text-gray-700 rounded-xl text-xs sm:text-sm font-semibold hover:border-black hover:text-black hover:bg-gray-50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 text-center group-hover:shadow-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Demo
          </motion.a>
        </div>
      </div>
      
      {/* Decorative corner element */}
      <div className="absolute top-0 right-0 w-0 h-0 border-l-[25px] sm:border-l-[30px] border-l-transparent border-t-[25px] sm:border-t-[30px] border-t-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </motion.div>
  );
};

export default ProjectCard;