import React from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { getProjectById, getRelatedProjects } from '../../data/projectsData';
import ProjectCard from '../ui/ProjectCard';
import SEO from '../ui/SEO';
import portoprev from '../../assets/images/portoprev.png';
import musicprev from '../../assets/images/musicprev.png';
import animalprev from '../../assets/images/animalprev.png';
import expensepreview from '../../assets/images/expensepreview.png';
import spotifyprev from '../../assets/images/spotifyprev.png';
import calcuprev from '../../assets/images/calcuprev.png';
import camapignprev from '../../assets/images/camapignprev.png';

const ProjectDetail = () => {
  const filenameToSrc = {
    'portoprev.png': portoprev,
    'musicprev.png': musicprev,
    'animalprev.png': animalprev,
    'expensepreview.png': expensepreview,
    'spotifyprev.png': spotifyprev,
    'calcuprev.png': calcuprev,
    'camapignprev.png': camapignprev,
  };
  const { id } = useParams();
  const project = getProjectById(id);
  const demoUrl = project?.liveUrl;
  const relatedProjects = getRelatedProjects(id, 3);

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h1>
          <p className="text-gray-600 mb-8">The project you're looking for doesn't exist.</p>
          <Link 
            to="/projects" 
            className="inline-flex items-center space-x-2 px-6 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
          >
            <FaArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title={`${project.title} - Portfolio Ruga`}
        description={project.longDescription || project.description}
        keywords={`${project.technologies.join(', ')}, web development, project, portfolio`}
        url={`${window.location.origin}/project/${project.id}`}
      />
      
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link 
              to="/projects" 
              className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors"
            >
              <FaArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>
            
            <h1 className="text-xl font-bold text-black">{project.title}</h1>
            
            <div className="flex space-x-4">
              {demoUrl && (
                <a 
                  href={demoUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-gray-600 hover:text-black transition-colors"
                >
                  <FaExternalLinkAlt className="w-4 h-4" />
                  <span>View Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                  {project.category}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
                {project.title}
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                {project.longDescription || project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.map((tech, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 bg-black text-white rounded-md text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
                          <div className="flex space-x-4">
              {demoUrl && (
                <a 
                  href={demoUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
                >
                  <FaExternalLinkAlt className="w-4 h-4" />
                  <span>View Demo</span>
                </a>
              )}
            </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-w-16 aspect-h-10 bg-gray-200 rounded-lg overflow-hidden">
                {project.screenshots && project.screenshots.length > 0 ? (
                  <img
                    src={filenameToSrc[project.screenshots[0]]}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-gray-500 text-lg">Project Screenshot</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-black mb-8 text-center">Project Overview</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 leading-relaxed">
                {project.longDescription || project.description}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
      {project.features && project.features.length > 0 && (
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-black mb-12 text-center">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {project.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="p-6 bg-gray-50 rounded-lg"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-xl font-semibold text-black mb-3">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Challenges & Solutions */}
      {project.challenges && project.challenges.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-black mb-12 text-center">Challenges & Solutions</h2>
              <div className="space-y-8">
                {project.challenges.map((challenge, index) => (
                  <motion.div
                    key={index}
                    className="bg-white p-8 rounded-lg shadow-sm border"
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-xl font-semibold text-black mb-4">{challenge.title}</h3>
                    <p className="text-gray-600 mb-4">{challenge.problem}</p>
                    <div className="border-l-4 border-black pl-4">
                      <h4 className="font-semibold text-black mb-2">Solution:</h4>
                      <p className="text-gray-600">{challenge.solution}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* What I Learned */}
      {project.learnings && project.learnings.length > 0 && (
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-black mb-12 text-center">What I Learned</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.learnings.map((learning, index) => (
                  <motion.div
                    key={index}
                    className="p-6 bg-gray-50 rounded-lg"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-lg font-semibold text-black mb-3">{learning.title}</h3>
                    <p className="text-gray-600">{learning.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-black mb-12 text-center">Related Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedProjects.map((relatedProject, index) => (
                  <ProjectCard 
                    key={relatedProject.id}
                    project={relatedProject}
                    index={index}
                    showDetailButton={true}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProjectDetail;