import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function Timeline() {
  const steps = [
    { title: 'Project Initiation', desc: 'Understanding the vision.' },
    { title: 'Rough Cut', desc: 'Assembling the core narrative.' },
    { title: 'VFX & Color', desc: 'Applying color grading.' },
    { title: 'Sound Design', desc: 'Adding foley & mixing.' },
    { title: 'Final Delivery', desc: 'Exporting highest quality.' },
  ];

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const radius = 220; // Radius of the circle

  return (
    <section id="timeline" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title" style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>My Process</h2>
          
          <div style={{
            position: 'relative',
            height: isMobile ? 'auto' : `${radius * 2 + 100}px`,
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'initial',
            alignItems: 'center',
            justifyContent: 'center',
            gap: isMobile ? '1.5rem' : '0'
          }}>
            {!isMobile && (
              <div style={{
                position: 'absolute',
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: 'var(--primary-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 'bold',
                fontSize: '1.2rem',
                textAlign: 'center',
                boxShadow: '0 0 30px rgba(255, 107, 0, 0.4)'
              }}>
                The Core Workflow
              </div>
            )}

            {steps.map((step, index) => {
              const angle = (index / steps.length) * 2 * Math.PI - Math.PI / 2;
              const x = isMobile ? 0 : Math.cos(angle) * radius;
              const y = isMobile ? 0 : Math.sin(angle) * radius;

              return (
                <motion.div 
                  key={index}
                  className="glass-panel"
                  style={{
                    position: isMobile ? 'relative' : 'absolute',
                    left: isMobile ? 'auto' : `calc(50% + ${x}px - 100px)`,
                    top: isMobile ? 'auto' : `calc(50% + ${y}px - 60px)`,
                    width: '200px',
                    padding: '1.5rem',
                    textAlign: 'center',
                    border: '1px solid var(--primary-color)'
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  whileHover={{ scale: 1.1, zIndex: 20 }}
                >
                  <div style={{
                    position: 'absolute',
                    top: '-15px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--primary-color)',
                    color: '#fff',
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold'
                  }}>
                    {index + 1}
                  </div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '0.5rem' }}>{step.title}</h3>
                  <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
