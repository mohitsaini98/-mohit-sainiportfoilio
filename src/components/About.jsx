import { motion } from 'framer-motion';
import { BookOpen, Code2, Users, GraduationCap } from 'lucide-react';

const About = () => {
  const skills = [
    "HTML5", "CSS3", "JavaScript", "Bootstrap", "MongoDB", "React", "Python", "DSA"
  ];
  
  const softSkills = [
    "Communication", "Teamwork", "Problem-solving", "Leadership", "Dependability"
  ];

  const education = [
    {
      degree: "B.Tech (CSE) - 3rd Year",
      school: "Geeta University, Panipat",
      year: "2023 – Present"
    },
    {
      degree: "Intermediate",
      school: "S.C.R Heritage School, Panipat",
      year: "2022 – 2023"
    },
    {
      degree: "Secondary Examination",
      school: "B.R Modern Sr.Sec.School, Panipat",
      year: "2020 – 2021"
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">About <span>Me</span></h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            
            {/* Education Section */}
            <div className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <GraduationCap size={28} color="var(--accent-primary)" />
                <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Education</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {education.map((item, idx) => (
                  <div key={idx} style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid var(--glass-border)' }}>
                    <div style={{ position: 'absolute', left: '-6px', top: '0', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-primary)' }} />
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--fg-primary)' }}>{item.degree}</h4>
                    <p style={{ color: 'var(--fg-secondary)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>{item.school}</p>
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)', fontWeight: 500 }}>{item.year}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Section */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="glass-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <Code2 size={28} color="var(--accent-secondary)" />
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Technical Skills</h3>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                  {skills.map((skill, idx) => (
                    <span key={idx} style={{ 
                      padding: '8px 16px', 
                      background: 'rgba(59, 130, 246, 0.1)', 
                      border: '1px solid rgba(59, 130, 246, 0.2)',
                      borderRadius: '20px',
                      fontSize: '0.9rem',
                      color: '#e2e8f0'
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <Users size={28} color="#10b981" />
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Soft Skills</h3>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                  {softSkills.map((skill, idx) => (
                    <span key={idx} style={{ 
                      padding: '8px 16px', 
                      background: 'rgba(16, 185, 129, 0.1)', 
                      border: '1px solid rgba(16, 185, 129, 0.2)',
                      borderRadius: '20px',
                      fontSize: '0.9rem',
                      color: '#e2e8f0'
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
