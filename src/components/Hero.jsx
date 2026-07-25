import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 'var(--nav-height)' }}>
      <div className="container">
        <div style={{ maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p style={{ color: 'var(--accent-primary)', fontSize: '1.2rem', fontWeight: 500, marginBottom: '1rem' }}>
              Hello, I am
            </p>
            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1rem' }}>
              Mohit Saini
            </h1>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, color: 'var(--fg-secondary)', lineHeight: 1.2, marginBottom: '1.5rem' }}>
              I build interactive <span className="gradient-text">web experiences</span>.
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--fg-secondary)', maxWidth: '600px', marginBottom: '2.5rem', lineHeight: 1.6 }}>
              I'm a B.Tech (CSE) student and passionate MERN Stack Developer. I specialize in turning ideas into dynamic, user-friendly realities using modern web technologies. Committed to problem-solving and clean design.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn btn-primary">
                View My Work <ArrowRight size={20} />
              </a>
              <a href="#contact" className="btn btn-outline" style={{ background: 'var(--glass-bg)' }}>
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div style={{
        position: 'absolute',
        top: '20%',
        right: '10%',
        width: '400px',
        height: '400px',
        background: 'var(--accent-primary)',
        filter: 'blur(150px)',
        opacity: 0.2,
        borderRadius: '50%',
        zIndex: -1
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '5%',
        width: '300px',
        height: '300px',
        background: 'var(--accent-secondary)',
        filter: 'blur(150px)',
        opacity: 0.15,
        borderRadius: '50%',
        zIndex: -1
      }} />
    </section>
  );
};

export default Hero;
