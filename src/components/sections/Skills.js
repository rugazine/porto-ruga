import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const frontendSkills = [
    { name: 'Flutter', level: 'Expert' },
    { name: 'React', level: 'Advanced' },
    { name: 'HTML5', level: 'Expert' },
    { name: 'CSS3', level: 'Advanced' },
    { name: 'JavaScript', level: 'Expert' },
    { name: 'Dart', level: 'Advanced' },
    { name: 'Tailwind CSS', level: 'Intermediate' },
  ];

  const backendSkills = [
    { name: 'Laravel', level: 'Intermediate' },
    { name: 'MySQL', level: 'Intermediate' },
    { name: 'Postman', level: 'Intermediate' },
    { name: 'Firebase', level: 'Intermediate' },
    { name: 'RESTful APIs', level: 'Intermediate' },
  ];

  const tools = [
    { name: 'Git & GitHub', level: 'Advanced' },
    { name: 'VS Code', level: 'Expert' },
    { name: 'Android Studio', level: 'Intermediate' },
    { name: 'Figma', level: 'Intermediate' },
    { name: 'Composer', level: 'Intermediate' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.3
      } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  const getSkillPercentage = (level) => {
    switch (level) {
      case 'Expert':
        return 100;
      case 'Advanced':
        return 80;
      case 'Intermediate':
        return 60;
      case 'Beginner':
        return 40;
      default:
        return 0;
    }
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-staatliches font-bold text-black mb-6">My Skills</h2>
          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            Here's a comprehensive overview of my technical skills and proficiency levels.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <motion.div 
            className="bg-white rounded-lg shadow-md p-4 sm:p-6 border border-gray-200"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="flex items-center mb-4 sm:mb-6">
              <div className="p-2 sm:p-3 bg-gray-100 rounded-lg mr-3 sm:mr-4">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black">Frontend Development</h3>
            </div>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-3 sm:space-y-4"
            >
              {frontendSkills.map((skill, index) => (
                <motion.div key={index} variants={itemVariants} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm sm:text-base text-gray-700 font-medium">{skill.name}</span>
                    <span className="text-xs sm:text-sm text-gray-500">{skill.level}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="bg-black h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: getSkillPercentage(skill.level) + '%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg shadow-md p-4 sm:p-6 border border-gray-200"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="flex items-center mb-4 sm:mb-6">
              <div className="p-2 sm:p-3 bg-gray-100 rounded-lg mr-3 sm:mr-4">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black">Backend Development</h3>
            </div>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-3 sm:space-y-4"
            >
              {backendSkills.map((skill, index) => (
                <motion.div key={index} variants={itemVariants} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm sm:text-base text-gray-700 font-medium">{skill.name}</span>
                    <span className="text-xs sm:text-sm text-gray-500">{skill.level}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="bg-black h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: getSkillPercentage(skill.level) + '%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg shadow-md p-4 sm:p-6 border border-gray-200 md:col-span-2 lg:col-span-1"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="flex items-center mb-4 sm:mb-6">
              <div className="p-2 sm:p-3 bg-gray-100 rounded-lg mr-3 sm:mr-4">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black">Tools & Others</h3>
            </div>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-3 sm:space-y-4"
            >
              {tools.map((skill, index) => (
                <motion.div key={index} variants={itemVariants} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm sm:text-base text-gray-700 font-medium">{skill.name}</span>
                    <span className="text-xs sm:text-sm text-gray-500">{skill.level}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="bg-black h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: getSkillPercentage(skill.level) + '%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div 
            className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center justify-center h-24 border border-gray-200"
            whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
          >
            <svg className="w-10 h-10 mb-1" viewBox="0 0 24 24" fill="none">
              <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" fill="#E34F26"/>
            </svg>
            <span className="text-xs font-medium text-gray-700">HTML5</span>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center justify-center h-24 border border-gray-200"
            whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
          >
            <svg className="w-10 h-10 mb-1" viewBox="0 0 24 24" fill="none">
              <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91 .804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" fill="#1572B6"/>
            </svg>
            <span className="text-xs font-medium text-gray-700">CSS3</span>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center justify-center h-24 border border-gray-200"
            whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
          >
            <svg className="w-10 h-10 mb-1" viewBox="0 0 24 24" fill="none">
              <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541 .569 4.471 1.365 1.02 3.361 1.244 3.616 2.205 .24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21 .48 .45 .689 .81 1.109 1.74 1.756 6.09 1.666 6.871-1.004 .029-.09 .24-.705 .074-1.65l.046 .067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232 .063 2.363-.138 2.711-.33 .689-1.18 .601-1.566 .48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305 .63 .75 1.172 1.324 1.517 .855 .51 2.004 .675 3.207 .405 .783-.226 1.458-.691 1.811-1.411 .51-.93 .402-2.07 .397-3.346 .012-2.054 0-4.109 0-6.179l.004-.056z" fill="#F7DF1E"/>
            </svg>
            <span className="text-xs font-medium text-gray-700">JavaScript</span>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center justify-center h-24 border border-gray-200"
            whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
          >
            <svg className="w-10 h-10 mb-1" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10.5" fill="#61DAFB"/>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#20232A"/>
            </svg>
            <span className="text-xs font-medium text-gray-700">React</span>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center justify-center h-24 border border-gray-200"
            whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
          >
            <svg className="w-10 h-10 mb-1" viewBox="0 0 48 48" fill="none">
              <path d="M24 12c-6 0-9.5 3-10.5 9 2-3 4.5-4.2 7.5-3.6 1.63.33 2.8 1.5 4.1 2.83C27 22 29.1 24 33 24c6 0 9.5-3 10.5-9-2 3-4.5 4.2-7.5 3.6-1.63-.33-2.8-1.5-4.1-2.83C30 14 27.9 12 24 12zm-10.5 15c-6 0-9.5 3-10.5 9 2-3 4.5-4.2 7.5-3.6 1.63.33 2.8 1.5 4.1 2.83C16.5 37 18.6 39 22.5 39c6 0 9.5-3 10.5-9-2 3-4.5 4.2-7.5 3.6-1.63-.33-2.8-1.5-4.1-2.83C19.5 27 17.4 25 13.5 25z" fill="#38BDF8"/>
            </svg>
            <span className="text-xs font-medium text-gray-700">Tailwind</span>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center justify-center h-24 border border-gray-200"
            whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
          >
            <svg className="w-10 h-10 mb-1" viewBox="0 0 24 24" fill="none">
              <path d="M14.314 3.314L4.5 13.128l2.828 2.829 9.814-9.815L14.314 3.314zM21 9l-4.243-4.243-3.536 3.536L17.464 12 21 9zM7.328 16.672l3.536 3.536 3.536-3.536-3.536-3.536-3.536 3.536z" fill="#02569B"/>
            </svg>
            <span className="text-xs font-medium text-gray-700">Flutter</span>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center justify-center h-24 border border-gray-200"
            whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
          >
            <svg className="w-10 h-10 mb-1" viewBox="0 0 48 48" fill="none">
              <path d="M10 34l14 10 14-8V18L24 8 10 18v16z" fill="#0175C2"/>
              <path d="M24 8v36L10 34V18l14-10z" fill="#13B9FD" opacity=".6"/>
            </svg>
            <span className="text-xs font-medium text-gray-700">Dart</span>
          </motion.div>

          <motion.div className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center justify-center h-24 border border-gray-200" whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}>
            <svg className="w-10 h-10 mb-1" viewBox="0 0 24 24" fill="none"><path d="M4 20l8-8-8-8h5l8 8-8 8H4z" fill="#FF2D20"/></svg>
            <span className="text-xs font-medium text-gray-700">Laravel</span>
          </motion.div>

          <motion.div className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center justify-center h-24 border border-gray-200" whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}>
            <svg className="w-10 h-10 mb-1" viewBox="0 0 64 64" fill="none"><path d="M12 48h40l-8-8H12v8z" fill="#00618A"/><path d="M52 16H20l8 8h24v-8z" fill="#E48E00"/></svg>
            <span className="text-xs font-medium text-gray-700">MySQL</span>
          </motion.div>

          <motion.div className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center justify-center h-24 border border-gray-200" whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}>
            <svg className="w-10 h-10 mb-1" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#FFCA28"/><path d="M7 13h10M7 11h10M7 9h6" stroke="#FB8C00" strokeWidth="2" strokeLinecap="round"/></svg>
            <span className="text-xs font-medium text-gray-700">Firebase</span>
          </motion.div>

          <motion.div className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center justify-center h-24 border border-gray-200" whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}>
            <svg className="w-10 h-10 mb-1" viewBox="0 0 24 24" fill="none"><path d="M4 7h16v2H4zM4 15h16v2H4z" fill="#000"/><rect x="4" y="9" width="6" height="6" rx="1" fill="#000"/><rect x="14" y="9" width="6" height="6" rx="1" fill="#000"/></svg>
            <span className="text-xs font-medium text-gray-700">REST API</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;