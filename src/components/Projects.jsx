import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

// Image imports
import gf1 from '../assests/projects/goodfoot1.png';
import gf2 from '../assests/projects/goodfoot.png';
import SVG_1 from '../assests/projects/sdg1.png';
import SVG_2 from '../assests/projects/sdg2.png';
import remote from '../assests/projects/remote.png';
import remote1 from '../assests/projects/remote1.png';
import remote2 from '../assests/projects/remote2.png';
import ems from '../assests/projects/ems.png';
import ems1 from '../assests/projects/ems1.png';
import ems2 from '../assests/projects/ems2.png';
import inv from '../assests/projects/inv.png';
import inv1 from '../assests/projects/inv1.png';
import inv2 from '../assests/projects/inv2.png';
import kspcb from '../assests/projects/kspcb.png';
import kspcb1 from '../assests/projects/kspcb1.png';
import kspcb2 from '../assests/projects/kspcb2.png';
import pothole from '../assests/projects/poth.png';
import pothole1 from '../assests/projects/poth1.png';
import bb from '../assests/projects/bb.png';
import bb1 from '../assests/projects/bb1.png';
import bb2 from '../assests/projects/bb2.png';
import qt from '../assests/projects/qt.png';
import qt1 from '../assests/projects/qt1.png';
import telanganapcb from '../assests/projects/telangana.jpeg';
import telanganapcb1 from '../assests/projects/telangana1.jpeg';
import telanganapcb2 from '../assests/projects/telangana2.jpeg';
import Tree_1_Placeholder from '../assests/projects/tree.png';

const projects = [
  {
    title: 'Remote Operations Control',
    description:
      'Industrial control dashboard enabling remote operation of pumps and valves. Features real-time trip alerts, remote shutdown capabilities, and operational status monitoring with canvas-based visualizations.',
    role: 'Systems Architect - WebSocket Implementation & Control Logic',
    images: [remote, remote1, remote2],
    technologies: ['React', 'Node.js', 'WebSockets', 'Canvas API'],
    category: 'Industrial IoT',
  },

  {
    title: 'Telangana Pollution AI Monitor',
    description:
      'Web application for Telangana Pollution Control Board featuring AI-powered stack emission detection using computer vision. Automatically generates regulatory notices and calculates pollution-based compensation using Gemini AI.',
    role: 'Full Stack Developer - AI Detection & Automation',
    images: [telanganapcb, telanganapcb1, telanganapcb2],
    technologies: ['React', 'Node.js', 'Gemini API', 'Computer Vision'],
    category: 'Government AI',
  },

  {
    title: 'BigBasket Operations Hub',
    description:
      'Real-time operations dashboard for e-commerce fulfillment. Tracks rain sensor device status, generates QR-based sensor profiles, manages OTA firmware updates, and allows remote device configuration for logistics optimization.',
    role: 'Frontend Developer - Data Visualization & Device Management',
    images: [bb, bb1, bb2],
    technologies: [
      'React',
      'Node.js',
      'Tailwind CSS',
      'QR Integration',
      'OTA Updates',
    ],
    category: 'E-commerce Tech',
  },

  {
    title: 'Goodfoot Carbon Dashboard',
    description:
      'Comprehensive analytics dashboard for the Goodfoot application—a platform built to reduce carbon emissions through daily activity tracking. Features real-time user insights, emission analytics, and behavioral recommendations.',
    role: 'Lead Frontend Developer - UI/UX Design & API Integration',
    images: [gf1, gf2],
    technologies: [
      'React',
      'Redux',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
    ],
    category: 'Dashboard & Analytics',
  },

  {
    title: 'EMS Real-time Monitoring',
    description:
      'Advanced emission monitoring system displaying real-time sensor data via MQTT. Features live graphs, trend analysis, daily/monthly reports, automated alerts on threshold exceedance, carbon emission calculations, and email notifications.',
    role: 'Full Stack Developer - Backend Architecture & Real-time Visualization',
    images: [ems, ems1, ems2],
    technologies: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'MQTT',
      'WebSockets',
      'Nodemailer',
      'Chart.js',
      'S3 Bucket',
    ],
    category: 'IoT & Analytics',
  },

  {
    title: 'Inventory Management Suite',
    description:
      'Enterprise-level inventory management system for tracking stock levels, managing inventory across locations, and generating purchase orders. Simplifies stock monitoring and prevents overselling.',
    role: 'Software Engineer - Database Design & Inventory Logic',
    images: [inv, inv1, inv2],
    technologies: [
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Nodemailer',
    ],
    category: 'Business Software',
  },

  {
    title: 'KSPCB Monitoring Portal',
    description:
      'Real-time pollution monitoring dashboard for Karnataka State Pollution Control Board. Aggregates IoT sensor data to track environmental metrics, displays exceedance reports, and alerts authorities on violations. Deployed on state data center.',
    role: 'Backend Developer - IoT Integration & Alert Systems',
    images: [kspcb, kspcb1, kspcb2],
    technologies: [
      'Node.js',
      'Express',
      'MongoDB',
      'Real-time Data Integration',
      'Alert Systems',
    ],
    category: 'Government Tech',
  },

  {
    title: 'Pothole Detection AI',
    description:
      'AI-powered computer vision system for detecting and mapping potholes. Uses YOLOv8 trained models to identify road damage from images and provides API integration for web-based analysis and reporting.',
    role: 'AI Research Lead - Model Training & API Integration',
    images: [pothole, pothole1],
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'React', 'REST API'],
    category: 'Computer Vision',
  },

  {
    title: 'Tree Height Calculator',
    description:
      'Automated measurement system for calculating tree heights using image processing. Leverages geometry calculations and pixel analysis to estimate tree dimensions from photographs.',
    role: 'Algorithm Engineer - Computer Vision & Geometry Logic',
    images: [Tree_1_Placeholder],
    technologies: ['React', 'Node.js', 'Tailwind CSS', 'Image Processing'],
    category: 'Environmental Tech',
  },

  {
    title: 'Water Flow QML Dashboard',
    description:
      'Cross-platform desktop dashboard for a publicly listed company monitoring water distribution systems. Built with Qt for enterprise-grade performance and real-time data visualization.',
    role: 'C++ Developer - Hardware Abstraction & QML Styling',
    images: [qt, qt1],
    technologies: ['C++', 'Qt', 'QML'],
    category: 'Enterprise Software',
  },

  {
    title: 'SVG Solutions Website',
    description:
      'High-performance corporate website showcasing vector graphics solutions. Features optimized SVG rendering, smooth animations, and a responsive design for seamless user experience across all devices.',
    role: 'Frontend Developer - UI Design & SVG Optimization',
    images: [SVG_1, SVG_2],
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    category: 'Web Development',
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('All');

  // Categories
  const uniqueCategories = [...new Set(projects.map((p) => p.category))];
  const categories = ['All', ...uniqueCategories];

  // Filtered Projects
  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      id="projects"
      className="py-24 bg-white dark:bg-gray-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-gray-900 dark:text-white mb-4">
            Project Portfolio
          </h2>

          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>

          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            A collection of full-stack and specialized projects spanning web
            development, IoT systems, AI/CV, and enterprise solutions.
            ({projects.length} projects)
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap gap-3"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 flex items-center justify-between"
        >
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
            {filter === 'All' ? 'All Projects' : filter}
          </h3>

          <p className="text-sm text-gray-600 dark:text-gray-400">
            Showing {filteredProjects.length} project
            {filteredProjects.length !== 1 ? 's' : ''}
          </p>
        </motion.div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            key={filter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={`${project.title}-${index}`}
                variants={itemVariants}
                layout
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer"
              >
                <ProjectCard
                  project={project}
                  index={index}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-500 dark:text-gray-400">
              No projects found in this category
            </p>
          </motion.div>
        )}
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;