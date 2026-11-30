import React from 'react';
import Navbar from '../components/layout/Navbar';
import Projects from '../components/sections/Projects';
import Footer from '../components/layout/Footer';
import SEO from '../components/ui/SEO';

const ProjectsPage = () => {
  return (
    <>
      <SEO 
        title="Projects - Portfolio"
        description="Explore my portfolio of web applications and digital solutions."
      />
      <Navbar />
      <main>
        <Projects />
      </main>
      <Footer />
    </>
  );
};

export default ProjectsPage;

