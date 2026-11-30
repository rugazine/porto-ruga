import React, { createContext, useContext, useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

export const AnimationContext = createContext();

export const AnimationProvider = ({ children }) => {
  // Mouse position for cursor effects
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  
  // Smooth spring animation for cursor
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  
  // State for page transitions
  const [exitPageAnimation, setExitPageAnimation] = useState(false);
  
  // Update cursor position on mouse move
  const updateMousePosition = (e) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };
  
  // Initialize mouse move event listener
  React.useEffect(() => {
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, [updateMousePosition]);
  
  // Animation variants for common elements
  const fadeInUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 500,
        delay: custom * 0.1 || 0,
      },
    }),
  };
  
  const staggerContainerVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };
  
  const scaleUpVariant = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (custom) => ({
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 500,
        delay: custom * 0.1 || 0,
      },
    }),
  };
  
  // Page transition variants
  const pageVariants = {
    initial: {
      opacity: 0,
    },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeInOut',
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.5,
        ease: 'easeInOut',
      },
    },
  };
  
  // Hover animation presets
  const buttonHoverAnimation = {
    scale: 1.05,
    transition: { duration: 0.2 },
  };
  
  const cardHoverAnimation = {
    y: -10,
    transition: { duration: 0.3, ease: 'easeOut' },
  };
  
  const linkHoverAnimation = {
    x: 5,
    transition: { duration: 0.2 },
  };
  
  return (
    <AnimationContext.Provider
      value={{
        cursorXSpring,
        cursorYSpring,
        exitPageAnimation,
        setExitPageAnimation,
        fadeInUpVariant,
        staggerContainerVariant,
        scaleUpVariant,
        pageVariants,
        buttonHoverAnimation,
        cardHoverAnimation,
        linkHoverAnimation,
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
};

// Custom hook to use animation context
export const useAnimation = () => useContext(AnimationContext);