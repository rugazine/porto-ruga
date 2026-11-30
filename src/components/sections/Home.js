import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-scroll';
import { useNavigate } from "react-router-dom";
import { useAnimation } from "../../context/AnimationContext";
import basketballIcon from '../../assets/images/basketball.png';
import computerIcon from '../../assets/images/computer.png';
import guitarIcon from '../../assets/images/guitar.png';
import soccerIcon from '../../assets/images/soccer.png';
import portrait from "../../assets/images/aboutme.jpg";
import codeIcon from "../../assets/images/mdi_code.svg";
import portofolioweb from "../../assets/images/portofolioweb.png";
import peteducation from "../../assets/images/peteducation.png";
import musiceducation from "../../assets/images/musiceducation.png";
import calculator from "../../assets/images/calculator.png";
import spotify from "../../assets/images/spotify.png";
import expensetracker from "../../assets/images/expensetracker.png";
import campaigncoffee from "../../assets/images/campaigncoffee.png";
import portoprev from "../../assets/images/portoprev.png";
import musicprev from "../../assets/images/musicprev.png";
import animalprev from "../../assets/images/animalprev.png";
import expensepreview from "../../assets/images/expensepreview.png";
import spotifyprev from "../../assets/images/spotifyprev.png";
import camapignprev from "../../assets/images/camapignprev.png";

// Variants untuk design baru
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const floatKeyframes = {
  y: [0, -8, 0],
  rotate: [0, 6, 0],
  transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
};

const roles = ["Designer", "Developer", "Problem Solver", "Lifelong Learner"];

const Hero = () => {
  const navigate = useNavigate();
  const { staggerContainerVariant } = useAnimation?.() || {};
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);
  const y3 = useTransform(scrollY, [0, 300], [0, -150]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);

  // Parallax untuk design baru
  const yParallax = useTransform(scrollY, [0, 300], [0, -60]);
  const opacityParallax = useTransform(scrollY, [0, 200], [1, 0.6]);

  const [roleIndex, setRoleIndex] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 1800);
    return () => clearInterval(t);
  }, []);

  const handleViewWork = () => {
    const homeSection = document.getElementById('home');
    const nextSection = homeSection?.nextElementSibling;
    if (nextSection && 'scrollIntoView' in nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* DESIGN LAMA - HERO SECTION */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50">
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-100/20 to-purple-100/20 animate-pulse"></div>
        </div>
        
        {/* Parallax Background Elements */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: y3, opacity: 0.1 }}
        >
          <div className="absolute top-20 left-10 w-32 h-32 bg-gray-200 rounded-full"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-gray-300 rounded-full"></div>
          <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-gray-200 rounded-full"></div>
          <div className="absolute top-1/2 right-1/2 w-6 h-6 bg-gray-400 rotate-45"></div>
          <div className="absolute bottom-1/3 right-10 w-8 h-8 bg-gray-300 rotate-12"></div>
        </motion.div>
        
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: y2, opacity: 0.05 }}
        >
          <div className="absolute top-60 right-10 w-40 h-40 bg-gray-400 rounded-full"></div>
          <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gray-300 rounded-full"></div>
          <div className="absolute top-1/3 left-20 w-16 h-16 bg-gray-200 rounded-full"></div>
          <div className="absolute top-3/4 left-1/3 w-12 h-12 bg-gray-400 rounded-lg rotate-45"></div>
          <div className="absolute top-10 left-1/2 w-4 h-4 bg-gray-500 rotate-12"></div>
        </motion.div>
        
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: y1, opacity: 0.03 }}
        >
          <div className="absolute top-32 right-1/4 w-48 h-48 bg-gray-500 rounded-full"></div>
          <div className="absolute bottom-60 left-10 w-36 h-36 bg-gray-400 rounded-full"></div>
          <div className="absolute top-2/3 right-40 w-24 h-24 bg-gray-300 rounded-full"></div>
          <div className="absolute bottom-10 left-1/2 w-16 h-16 bg-gray-500 rounded-lg rotate-45"></div>
          <div className="absolute top-1/4 left-3/4 w-10 h-10 bg-gray-400 rotate-12"></div>
          <div className="absolute bottom-1/2 right-1/4 w-6 h-6 bg-gray-300 rounded-full"></div>
        </motion.div>
        
        {/* Floating geometric shapes with different animations */}
        <motion.div 
          className="absolute inset-0 z-0"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          style={{ opacity: 0.02 }}
        >
          <div className="absolute top-1/4 right-1/3 w-32 h-32 border-2 border-gray-400 rounded-full"></div>
          <div className="absolute bottom-1/4 left-1/4 w-24 h-24 border border-gray-300 rotate-45"></div>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ opacity }}
            className="space-y-8"
          >
            <div className="relative">
              <motion.h1 
                className="text-4xl md:text-6xl lg:text-8xl text-black mb-8 relative z-10"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                <motion.span 
                  className="block font-instrument font-thin italic text-black text-2xl md:text-4xl lg:text-5xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  Hello, I'm
                </motion.span>
                <motion.span 
                   className="block font-staatliches font-bold text-black"
                   initial={{ opacity: 0, scale: 0.8 }}
                   animate={{ opacity: 1, scale: 1 }}
                   transition={{ delay: 1, duration: 0.8, type: "spring", stiffness: 100 }}
                   whileHover={{ scale: 1.05 }}
                 >
                  Ruga Zinedine
                </motion.span>
              </motion.h1>
              
              {/* Animated Hobbies - mengelilingi teks */}
              {/* Football - kiri atas */}
              <motion.div 
                className="absolute -top-8 -left-16 flex items-center space-x-2 text-xl md:text-2xl font-medium text-gray-600"
                initial={{ x: -100, y: -50, opacity: 0 }}
                animate={{ x: 0, y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
              >
                <motion.div 
                  className="flex items-center space-x-2 p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0],
                    y: [0, -5, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    repeatDelay: 2,
                    delay: 1.5
                  }}
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 360,
                    boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)"
                  }}
                >
                  <img src={soccerIcon} alt="Football" className="w-8 h-8" />
                </motion.div>
              </motion.div>
              
              {/* Basketball - kanan atas */}
              <motion.div 
                className="absolute -top-8 -right-16 flex items-center space-x-2 text-xl md:text-2xl font-medium text-gray-600"
                initial={{ x: 100, y: -50, opacity: 0 }}
                animate={{ x: 0, y: 0, opacity: 1 }}
                transition={{ delay: 3, duration: 0.8 }}
              >
                <motion.div 
                  className="flex items-center space-x-2 p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, -5, 5, 0],
                    y: [0, -5, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    repeatDelay: 2,
                    delay: 3.5
                  }}
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: -360,
                    boxShadow: "0 0 20px rgba(251, 146, 60, 0.5)"
                  }}
                >
                  <img src={basketballIcon} alt="Basketball" className="w-8 h-8" />
                </motion.div>
              </motion.div>
              
              {/* Coding - kiri bawah */}
              <motion.div 
                className="absolute -bottom-15 -left-20 flex items-center space-x-2 text-xl md:text-2xl font-medium text-gray-600"
                initial={{ x: -100, y: 50, opacity: 0 }}
                animate={{ x: 0, y: 0, opacity: 1 }}
                transition={{ delay: 5, duration: 0.8 }}
              >
                <motion.div 
                  className="flex items-center space-x-2 p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0],
                    y: [0, -5, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    repeatDelay: 2,
                    delay: 5.5
                  }}
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 360,
                    boxShadow: "0 0 20px rgba(34, 197, 94, 0.5)"
                  }}
                >
                  <img src={computerIcon} alt="Coding" className="w-8 h-8" />
                </motion.div>
              </motion.div>
              
              {/* Music - kanan bawah */}
              <motion.div 
                className="absolute -bottom-15 -right-16 flex items-center space-x-2 text-xl md:text-2xl font-medium text-gray-600"
                initial={{ x: 100, y: 50, opacity: 0 }}
                animate={{ x: 0, y: 0, opacity: 1 }}
                transition={{ delay: 7, duration: 0.8 }}
              >
                <motion.div 
                  className="flex items-center space-x-2 p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, -5, 5, 0],
                    y: [0, -5, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    repeatDelay: 2,
                    delay: 7.5
                  }}
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: -360,
                    boxShadow: "0 0 20px rgba(168, 85, 247, 0.5)"
                  }}
                >
                  <img src={guitarIcon} alt="Music" className="w-8 h-8" />
                </motion.div>
              </motion.div>
            </div>
            
            <motion.div 
              className="mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.8 }}
            >
              <button 
                onClick={handleViewWork}
                className="cursor-pointer inline-block"
              >
                <motion.div 
                   className="relative bg-black p-3 w-14 h-14 shadow-xl rounded-full flex items-center justify-center backdrop-blur-sm border border-gray-200"
                   animate={{
                     y: [0, -10, 0],
                     boxShadow: [
                       "0 10px 30px rgba(0, 0, 0, 0.3)",
                       "0 20px 40px rgba(0, 0, 0, 0.4)",
                       "0 10px 30px rgba(0, 0, 0, 0.3)"
                     ]
                   }}
                   transition={{
                     duration: 2,
                     repeat: Infinity,
                     ease: "easeInOut"
                   }}
                   whileHover={{ 
                     scale: 1.2,
                     rotate: 360,
                     boxShadow: "0 25px 50px rgba(0, 0, 0, 0.6)"
                   }}
                   whileTap={{ scale: 0.9 }}
                 >
                  <motion.svg 
                    className="w-6 h-6 text-white" 
                    fill="none" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                  </motion.svg>
                  
                  {/* Pulse ring effect */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-white/30"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.7, 0, 0.7]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeOut"
                    }}
                  />
                </motion.div>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* DESIGN BARU - SECTION TAMBAHAN */}
      <section className="relative min-h-[100dvh] bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <motion.div
            variants={staggerContainerVariant || stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid items-center gap-12 lg:grid-cols-2"
          >
            {/* LEFT: EMPTY SPACE */}
            <motion.div variants={fadeUp} className="space-y-6">
              {/* Empty space - no text content */}
            </motion.div>

            {/* RIGHT: CARD / PORTRAIT */}
            <motion.div variants={fadeUp} className="relative">
              {/* Glow */}
              <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-r from-gray-200 to-gray-300 opacity-40 blur-2xl" />

              <div className="group relative rounded-[2rem] border border-black/10 bg-white p-4 shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]">
                <div className="overflow-hidden rounded-xl">
                  <motion.img
                    src={portrait}
                    alt="Portrait"
                    className="h-[420px] w-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                  />
                </div>

                {/* Floating Pills */}
                <motion.div
                  className="absolute -top-3 -right-3 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white shadow-lg"
                  initial={{ scale: 0.8, opacity: 0, rotate:10 }}
                  whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  React • Tailwind • Motion
                </motion.div>

                <motion.div
                  className="absolute -bottom-3 -left-3 rounded-full border-2 border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-900 shadow-lg"
                  initial={{ scale: 0.8, opacity: 0, rotate: -8 }}
                  whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                >
                  Open to work
                </motion.div>

                {/* Metrics strip */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[{ k: "+50", v: "Projects" }, { k: "5y+", v: "Experience" }, { k: "100%", v: "Commit" }].map(
                    (m, idx) => (
                      <div key={idx} className="rounded-lg bg-gray-50 p-3 text-center">
                        <div className="text-lg font-extrabold text-gray-900">{m.k}</div>
                        <div className="text-xs text-gray-600">{m.v}</div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* MARQUEE PROJECT PREVIEW (gambar/thumbnail) */}
          <div className="-mt-128 w-full px-2">
            <MarqueePreview onNavigateToProjects={() => navigate("/projects")} />
          </div>
        </div>
      </section>
    </>
  );
};

// ===== Simple marquee preview tanpa lib eksternal =====
function MarqueePreview({ onNavigateToProjects }) {
  // Kiri: web previews, Kanan: apps previews
  const webThumbs = [portoprev, musicprev, animalprev];
  const appThumbs = [expensepreview, spotifyprev, camapignprev];
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-black/90 shadow-lg w-full h-[1000px] px-12">
      {/* Unified overlay covering marquee and images */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/80 via-black/40 via-black/20 to-transparent" />
      <div className="grid grid-cols-2 gap-12 h-full">
        {/* Kolom Kiri (Web) - Bergerak Normal */}
        <motion.div
          className="flex flex-col gap-12"
          animate={{ y: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {[...webThumbs, ...webThumbs, ...webThumbs, ...webThumbs, ...webThumbs].map((src, i) => (
            <div key={i} className="h-96 w-full shrink-0 overflow-hidden rounded-xl relative">
              <img 
                src={src} 
                alt={`project-${i}`} 
                className="h-full w-full object-cover object-center"
                style={{ objectPosition: 'center 40%' }}
              />
            </div>
          ))}
        </motion.div>
        
        {/* Kolom Kanan (Apps) - Bergerak Lebih Lambat */}
        <motion.div
          className="flex flex-col gap-12"
          animate={{ y: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...appThumbs, ...appThumbs, ...appThumbs, ...appThumbs, ...appThumbs].map((src, i) => (
            <div key={i} className="h-96 w-full shrink-0 overflow-hidden rounded-xl relative">
              <img 
                src={src} 
                alt={`project-${i}`} 
                className="h-full w-full object-cover object-center"
                style={{ objectPosition: 'center 40%' }}
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Button Tengah Marquee */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
        <div className="flex flex-col items-center gap-6">
          {/* Speech Bubble */}
          <motion.div
            className="pointer-events-auto bg-black text-white px-6 py-3 rounded-2xl shadow-2xl relative"
            style={{ 
              transform: 'rotate(25deg) !important',
              transformOrigin: 'center center'
            }}
            whileHover={{ 
              scale: 1.05,
              rotate: -10,
              y: -5
            }}
            animate={{
              y: [0, -3, 0],
              rotate: [-20,20,-20]
            }}
            transition={{ 
              duration: 0.3,
              y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            <span className="text-base font-semibold">See Recent Work</span>
            {/* Chat Tail */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-black rotate-45"></div>
          </motion.div>
          
          {/* Folder Button */}
          <motion.button
            onClick={onNavigateToProjects}
            className="pointer-events-auto bg-white/80 text-black p-8 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 cursor-pointer"
            whileHover={{ 
              scale: 1.1,
              rotate: 5,
              y: -3
            }}
            whileTap={{ scale: 0.95 }}
            animate={{
              y: [0, 2, 0],
              rotate: [0, -2, 0]
            }}
            transition={{ 
              duration: 0.3,
              y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
              <path d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z" />
            </svg>
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default Hero;