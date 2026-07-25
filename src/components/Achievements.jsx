import { motion } from 'framer-motion';
import { Award, Star } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    { title: "Coordinator in HackForge 2.0", org: "Geeta University", year: "2026" },
    { title: "1st Position in Kabaddi (Sports Meet)", org: "Geeta University", year: "2025" },
    { title: "Certificate of code in dark and code relay", org: "Geeta University", year: "2025" },
    { title: "Best Performer Award in C programming", org: "Data flair", year: "2025" },
   
  ];

  const certifications = [
    "Python Developer Internship – Original Innovation LLP., Gurgaon (2025)",
    "Web development Internship - OCTANET Services Pvt. Ltd. (2024)",
    "Website designer Internship Certificate – Geeta Technical Hub (2024)"
  ];

  return (
    <section id="achievements" className="section" style={{ background: 'linear-gradient(to bottom, var(--bg-dark), var(--bg-darker))' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
            
            {/* Achievements */}
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                Awards & <br/><span>Achievements</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {achievements.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ x: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}
                  >
                    <Award size={24} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: '4px' }} />
                    <div>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '4px' }}>{item.title}</h4>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--fg-secondary)', fontSize: '0.9rem' }}>{item.org}</span>
                        <span style={{ color: 'var(--accent-secondary)', fontSize: '0.8rem', fontWeight: 600 }}>{item.year}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                Professional <br/><span>Certifications</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {certifications.map((item, idx) => (
                  <div 
                    key={idx}
                    className="glass-card" 
                    style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
                  >
                    <Star size={24} color="var(--accent-secondary)" style={{ flexShrink: 0 }} />
                    <p style={{ fontSize: '1rem', fontWeight: 500, lineHeight: 1.5 }}>
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
