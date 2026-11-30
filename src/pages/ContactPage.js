import React from 'react';
import Navbar from '../components/layout/Navbar';
import Contact from '../components/sections/Contact';
import Footer from '../components/layout/Footer';
import SEO from '../components/ui/SEO';

const ContactPage = () => {
  return (
    <>
      <SEO 
        title="Contact - Portfolio"
        description="Get in touch with me for collaboration opportunities or project inquiries."
      />
      <Navbar />
      <main>
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default ContactPage;

