import React from 'react';
import Navbar from '../components/layout/Navbar';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Footer from '../components/layout/Footer';
import SEO from '../components/ui/SEO';

const AboutPage = () => {
  return (
    <>
      <SEO 
        title="About Me - Portfolio"
        description="Learn more about my background, skills, and experience in software development."
      />
      <Navbar />
      <main>
        <About />
        <Skills />
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
