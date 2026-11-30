import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { AnimationProvider } from './context/AnimationContext';
import Navbar from './components/layout/Navbar';
import Home from './components/sections/Home';
import Footer from './components/layout/Footer';
import ProjectDetail from './components/sections/ProjectDetail';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import SEO from './components/ui/SEO';

import ScrollToTop from './components/ui/ScrollToTop';

// Komponen untuk halaman utama
const HomePage = () => (
  <>
    <SEO 
      title="Home - Portfolio"
      description="Welcome to my portfolio website showcasing my projects and skills."
    />
    <Navbar />
    <main>
      <Home />
    </main>
    <Footer />
  </>
);

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AnimationProvider>
          <Router>
            <ScrollToTop />
            <div className="min-h-screen bg-white transition-colors duration-300">
              <SEO />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/project/:id" element={<ProjectDetail />} />
              </Routes>
            </div>
          </Router>
        </AnimationProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
