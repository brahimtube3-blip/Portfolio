import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Section {
  id: string;
  label: string;
}

interface SectionNavProps {
  sections: Section[];
}

export function SectionNav({ sections }: SectionNavProps) {
  const [active, setActive] = useState(sections[0].id);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
            // Show nav after first scroll away from hero
            if (id !== 'hero') setVisible(true);
            else setVisible(false);
          }
        },
        { threshold: 0.4 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach(o => o.disconnect());
  }, [sections]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          className="hide-on-mobile"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{
            position: 'fixed',
            left: '1.5rem',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '0',
          }}
        >
          {/* Vertical line track */}
          <div style={{
            position: 'absolute',
            left: '7px',
            top: 0,
            bottom: 0,
            width: '2px',
            backgroundColor: 'rgba(255,107,0,0.15)',
            borderRadius: '2px',
          }} />

          {sections.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <motion.a
                key={id}
                href={`#${id}`}
                title={label}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.5rem 0',
                  textDecoration: 'none',
                  position: 'relative',
                }}
              >
                {/* Dot */}
                <motion.div
                  animate={{
                    scale: isActive ? 1 : 0.6,
                    backgroundColor: isActive ? '#ff6b00' : 'rgba(255,107,0,0.3)',
                    boxShadow: isActive ? '0 0 10px rgba(255,107,0,0.6)' : 'none',
                  }}
                  transition={{ duration: 0.3 }}
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    flexShrink: 0,
                    border: '2px solid rgba(255,107,0,0.5)',
                  }}
                />

                {/* Label — only shown when active */}
                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, x: -10, width: 0 }}
                      animate={{ opacity: 1, x: 0, width: 'auto' }}
                      exit={{ opacity: 0, x: -10, width: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        color: 'var(--primary-color)',
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                      }}
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.a>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
