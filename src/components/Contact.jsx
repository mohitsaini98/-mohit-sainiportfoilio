import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="section" style={{ paddingBottom: '2rem' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card"
          style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', padding: '4rem 2rem' }}
        >
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Get In <span>Touch</span></h2>
          <p style={{ color: 'var(--fg-secondary)', fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '500px', margin: '0 auto 3rem auto', lineHeight: 1.6 }}>
            I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Let's build something amazing together!
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
            
            <a href="mailto:mohit.saini29639@gmail.com" style={{ textDecoration: 'none', color: 'inherit' }}>
              <motion.div whileHover={{ y: -5 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '60px', height: '60px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <Mail color="var(--accent-primary)" size={28} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, marginBottom: '4px' }}>Email</h4>
                  <p style={{ color: 'var(--fg-secondary)', fontSize: '0.9rem' }}>mohit.saini<br/>29639@gmail.com</p>
                </div>
              </motion.div>
            </a>

            <a href="tel:9991279714" style={{ textDecoration: 'none', color: 'inherit' }}>
              <motion.div whileHover={{ y: -5 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '60px', height: '60px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <Phone color="var(--accent-secondary)" size={28} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, marginBottom: '4px' }}>Phone</h4>
                  <p style={{ color: 'var(--fg-secondary)', fontSize: '0.9rem' }}>9991279714</p>
                </div>
              </motion.div>
            </a>

            <a href="https://www.linkedin.com/in/mohit-saini-1861a3296/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
              <motion.div whileHover={{ y: -5 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '60px', height: '60px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <FaLinkedin color="var(--accent-primary)" size={28} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, marginBottom: '4px' }}>LinkedIn</h4>
                  <p style={{ color: 'var(--fg-secondary)', fontSize: '0.9rem' }}>Mohit Saini</p>
                </div>
              </motion.div>
            </a>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <MapPin color="var(--accent-secondary)" size={28} />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '4px' }}>Location</h4>
                <p style={{ color: 'var(--fg-secondary)', fontSize: '0.9rem' }}>Panipat, Haryana</p>
              </div>
            </div>

          </div>
        </motion.div>

        <div style={{ textAlign: 'center', marginTop: '4rem', paddingBottom: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
          <p style={{ color: 'var(--fg-secondary)', fontSize: '0.9rem' }}>
            &copy; {new Date().getFullYear()} Mohit Saini. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
