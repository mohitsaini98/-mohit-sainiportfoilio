import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "MERN Stack Intern",
      company: "Excellence Technology",
      date: "June 2026 - July 2026",
      points: [
        "Developing full-stack web applications using MongoDB, Express.js, React, and Node.js.",
        "Built and integrated RESTful APIs to connect frontend React components with backend Node.js services.",
        "Collaborated with the development team to design scalable database schemas using MongoDB.",
        "Gained hands-on experience with authentication, state management, and deployment workflows."
      ]
    },
    {
      role: "Python Developer Internship",
      company: "Original Innovation LLP, Gurgaon",
      date: "June 2025 - July 2025",
      points: [
        "Worked on Python development concepts to build and test backend functionalities.",
        "Gained hands-on experience with object-oriented programming, debugging, and code optimization.",
        "Collaborated with the project manager to understand real-world software workflows."
      ]
    },
    {
      role: "Full Stack Developer Intern",
      company: "OCTANET",
      date: "December 2024",
      points: [
        "Used knowledge of frontend and backend development in building a useful application.",
        "Applied technical skills including HTML, CSS, PHP, and MySQL."
      ]
    },
    {
      role: "Web Designer Intern",
      company: "Geeta Technical Hub",
      date: "June 2024 - August 2024",
      points: [
        "Created beautiful portfolio designs and an interactive Simon game.",
        "Utilized technical skills like HTML, CSS, JavaScript, and Bootstrap."
      ]
    }
  ];

  return (
    <section id="experience" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">Work <span>Experience</span></h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
            {/* Timeline Line */}
            <div style={{
              position: 'absolute',
              left: '24px',
              top: '0',
              bottom: '0',
              width: '2px',
              background: 'var(--glass-border)',
              zIndex: 0
            }}></div>

            {experiences.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card" 
                style={{ position: 'relative', zIndex: 1, marginLeft: '3rem' }}
              >
                {/* Timeline Dot */}
                <div style={{
                  position: 'absolute',
                  left: '-3.7rem',
                  top: '24px',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'var(--bg-dark)',
                  border: '2px solid var(--accent-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 15px rgba(59, 130, 246, 0.3)'
                }}>
                  <Briefcase size={18} color="var(--accent-primary)" />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--fg-primary)' }}>{exp.role}</h3>
                    <h4 style={{ fontSize: '1rem', color: 'var(--accent-secondary)', fontWeight: 500 }}>{exp.company}</h4>
                  </div>
                  <span style={{ 
                    padding: '4px 12px', 
                    background: 'rgba(255,255,255,0.05)', 
                    borderRadius: '20px', 
                    fontSize: '0.85rem',
                    color: 'var(--fg-secondary)'
                  }}>
                    {exp.date}
                  </span>
                </div>
                
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                  {exp.points.map((point, pIdx) => (
                    <li key={pIdx} style={{ 
                      position: 'relative', 
                      paddingLeft: '1.5rem', 
                      marginBottom: '0.8rem',
                      color: 'var(--fg-secondary)',
                      lineHeight: 1.6
                    }}>
                      <span style={{
                        position: 'absolute',
                        left: 0,
                        top: '10px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: 'var(--accent-primary)'
                      }}></span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
