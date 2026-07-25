import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "E-commerce Website",
      year: "2026",
      description: "Built a scalable e-commerce platform with dynamic product catalogs, seamless user authentication, and robust backend database integration.",
      tags: ["React js", "Node js", "Mongo DB"]
    },
    {
      title: "Responsive Blog Website",
      year: "2025",
      description: "Developed a fully responsive blog platform allowing users to read, create, and manage posts with an intuitive and mobile-friendly interface. Implemented key features such as category-wise post display, comment section, and author profiles.",
      tags: ["HTML", "CSS", "Bootstrap", "JavaScript", "MongoDB"]
    },
    {
      title: "Hand Gesture Recognition",
      year: "2025",
      description: "Developed a computer vision system utilizing advanced machine learning models to detect, track, and interpret hand gestures in real-time.",
      tags: ["Python", "Mediapipe", "Django"]
    },
    {
      title: "Simon Game",
      year: "2024",
      description: "Developed an interactive memory-based game that challenges users to repeat color and sound sequences in the correct order. Implemented dynamic pattern generation, user input validation, and real-time feedback using JavaScript.",
      tags: ["HTML", "CSS", "JavaScript"]
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">Featured <span>Projects</span></h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
            {projects.map((project, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
                className="glass-card" 
                style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{project.title}</h3>
                  <span style={{ fontSize: '0.9rem', color: 'var(--accent-secondary)' }}>{project.year}</span>
                </div>
                
                <p style={{ color: 'var(--fg-secondary)', flexGrow: 1, marginBottom: '1.5rem', lineHeight: 1.6 }}>
                  {project.description}
                </p>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.5rem' }}>
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} style={{
                      fontSize: '0.8rem',
                      padding: '4px 10px',
                      background: 'rgba(255,255,255,0.05)',
                      borderRadius: '4px',
                      color: 'var(--fg-primary)'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                  <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                    <ExternalLink size={16} /> Live Demo
                  </button>
                  <button className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                    <FaGithub size={16} /> Code
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
