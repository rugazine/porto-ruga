import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAnimation } from '../../context/AnimationContext';
import aboutMeImage from '../../assets/images/aboutme.jpg';
import basketballIcon from '../../assets/images/basketball.png';
import soccerIcon from '../../assets/images/soccer.png';
import guitarIcon from '../../assets/images/guitar.png';
import codeIcon from '../../assets/images/mdi_code.svg';

const About = () => {
  const { staggerContainerVariant } = useAnimation();
  const navigate = useNavigate();

  const handleViewWork = () => {
    navigate('/projects');
  };
  
  return (
    <section id="about" className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 border-2 border-gray-200 rounded-full opacity-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 border border-gray-300 rounded-full opacity-30"
          animate={{
            y: [0, 15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-32 left-1/4 w-16 h-16 bg-gray-100 rounded-full opacity-40"
          animate={{
            x: [0, 10, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">


        {}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            {}
            <div className="relative group">
              {}
              <div className="absolute -inset-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
              
              {}
              <div className="relative bg-white p-4 rounded-3xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500">
                <div className="w-full h-96 sm:h-[500px] rounded-2xl overflow-hidden">
                  <img 
                    src={aboutMeImage} 
                    alt="About Me" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>

              {}
              <motion.div 
                className="absolute -top-4 -right-4 bg-black text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
                initial={{ scale: 0, rotate: -10 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                viewport={{ once: true }}
              >
                Developer
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-4 -left-4 bg-white text-black px-4 py-2 rounded-full text-sm font-semibold shadow-lg border-2 border-gray-200"
                initial={{ scale: 0, rotate: 10 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                viewport={{ once: true }}
              >
                Designer
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-8"
          >
            {/* Introduction */}
            <div className="space-y-6">
              <motion.h3 
                className="text-3xl md:text-4xl font-bold text-black"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                Who am I?
              </motion.h3>
              
              <motion.p 
                className="text-lg text-gray-700 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
              >
                I'm a passionate software developer with a strong focus on creating beautiful and functional web applications. With expertise in modern frontend technologies like React, I strive to build user-friendly interfaces that provide exceptional user experiences.
              </motion.p>
              
              <motion.p 
                className="text-lg text-gray-700 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                viewport={{ once: true }}
              >
                My journey in software development began several years ago, and since then, I've worked on various projects that have helped me refine my skills and expand my knowledge. I'm constantly learning and exploring new technologies to stay at the forefront of web development.
              </motion.p>
            </div>

            {/* Hobbies Highlights */}
            <motion.div 
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3">
                  <img src={basketballIcon} alt="Basketball" className="w-5 h-5" />
                  <span className="font-semibold text-gray-800">Basketball</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">Point Guard, Shooting Guard</p>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3">
                  <img src={soccerIcon} alt="Soccer" className="w-5 h-5" />
                  <span className="font-semibold text-gray-800">Football</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">Winger, Back</p>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3">
                  <img src={guitarIcon} alt="Guitar" className="w-5 h-5" />
                  <span className="font-semibold text-gray-800">Guitar</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">Acoustic, Electric</p>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3">
                  <img src={codeIcon} alt="Code" className="w-5 h-5" />
                  <span className="font-semibold text-gray-800">Code</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">Frontend & Backend Development</p>
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              viewport={{ once: true }}
              className="pt-4"
            >
              <button 
                onClick={handleViewWork}
                className="bg-black text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer"
              >
                View My Projects
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;