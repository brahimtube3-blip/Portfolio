import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { AnimatedShape } from '../ui/AnimatedShape';
import { useTheme } from '../ui/ThemeProvider';
import { Moon, Sun } from '@phosphor-icons/react';

function useTypewriter(words: string[], typingSpeed = 100, deletingSpeed = 50, pause = 2000) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));
        if (text.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), pause);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return text;
}

export function Hero() {
  const { theme, toggleTheme } = useTheme();
  
  const titles = ["Brahim Djamel", "A Video Editor", "A Motion Maker" , "A Web Developer"];
  const typeText = useTypewriter(titles);

  const { scrollY } = useScroll();
  const yOffset = useTransform(scrollY, [0, 1000], [0, 350]); // Parallax scroll effect

  const [frontIndex, setFrontIndex] = useState(0);
  const images = ["/hero-portrait-2.jpg", "/hero-portrait.jpg"];

  const helloText = "Hello, I am".split("");

  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', zIndex: 1 }}>
      
      {/* Floating Left Image */}
      <motion.div
        style={{
          position: 'absolute',
          left: '5%',
          top: '25%',
          width: '320px',
          height: '420px',
          zIndex: 2,
          y: yOffset,
          cursor: 'pointer'
        }}
        initial={{ opacity: 0, rotate: -30, scale: 0.5, x: -100 }}
        whileInView={{ opacity: 1, rotate: -5, scale: 1, x: 0 }}
        exit={{ opacity: 0, rotate: 15, scale: 0.8, y: 100 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 1.2, type: 'spring', bounce: 0.4 }}
        onClick={() => setFrontIndex(prev => 1 - prev)}
        whileHover="hover"
      >
        <motion.div
          animate={{ y: [0, -15, 0], rotateZ: [0, 2, -1, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '100%', height: '100%', position: 'relative' }}
        >
          {images.map((src, i) => {
            const isFront = frontIndex === i;
            return (
              <motion.div 
                key={src}
                variants={{
                  hover: isFront ? {} : { x: 60, y: 20, rotateZ: 12, opacity: 0.9, scale: 0.95 }
                }}
                animate={{
                  zIndex: isFront ? 2 : 1,
                  scale: isFront ? 1 : 0.85,
                  opacity: isFront ? 1 : 0.5,
                  x: 0, y: 0, rotateZ: 0
                }}
                transition={{ duration: 0.4, type: 'spring', bounce: 0.3 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '24px',
                  boxShadow: isFront ? '0 30px 60px rgba(0,0,0,0.4), 0 0 0 2px rgba(255,107,0,0.5)' : '0 10px 30px rgba(0,0,0,0.5)',
                  overflow: 'hidden',
                  background: 'var(--surface-color)',
                  transformOrigin: 'bottom left'
                }}
              >
                <img
                  src={src}
                  alt="Brahim Djamel"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)',
                }} />
                {/* Hi Badge */}
                {isFront && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    style={{
                      position: 'absolute', bottom: '20px', right: '20px',
                      width: '80px', height: '80px',
                      backgroundColor: '#ccff66', borderRadius: '50%',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                      color: '#111', fontWeight: 'bold', fontSize: '1.5rem',
                      boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
                      border: '4px solid var(--bg-color)',
                      transform: 'rotate(10deg)'
                    }}
                  >
                    <span>Hi</span>
                    <span style={{ fontSize: '0.6rem', letterSpacing: 2 }}>•••</span>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      <button 
        onClick={toggleTheme}
        style={{
          position: 'absolute',
          top: '2rem',
          right: '2rem',
          background: 'transparent',
          border: 'none',
          color: 'var(--text-color)',
          cursor: 'pointer',
          zIndex: 50
        }}
      >
        {theme === 'dark' ? <Sun size={32} /> : <Moon size={32} />}
      </button>

      {/* Content moved to right to accommodate left image */}
      <div className="container" style={{ position: 'relative', zIndex: 10, display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
        <div style={{ maxWidth: '650px', paddingRight: '5%', zIndex: 10 }}>
          
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginBottom: '1rem', letterSpacing: '2px', textTransform: 'uppercase', display: 'flex' }}>
            {helloText.map((char, index) => (
              <motion.span
                key={index}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.1,
                  ease: "easeInOut"
                }}
                style={{ display: 'inline-block' }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h2>
          
          <div style={{ height: '120px', marginBottom: '1.5rem', position: 'relative', width: '100%' }}>
            <h1 style={{ fontSize: '4.5rem', lineHeight: '1.1', margin: 0, position: 'absolute', top: 0, left: 0, whiteSpace: 'nowrap' }}>
              {typeText}
              <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                style={{ color: 'var(--primary-color)', marginLeft: '4px' }}
              >
                |
              </motion.span>
            </h1>
          </div>

          <motion.p 
            style={{ fontSize: '1.25rem', opacity: 0.8, marginBottom: '2.5rem', maxWidth: '600px', lineHeight: '1.6' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Crafting cinematic experiences, smooth transitions, and engaging visual stories. Specialized in Premiere Pro, After Effects, and 3D Motion.
          </motion.p>
          <motion.div 
            style={{ display: 'flex', gap: '1rem' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <a href="#projects" className="btn-primary">View My Work</a>
            <a href="#contacts" className="btn-secondary">Let's Talk</a>
          </motion.div>
        </div>
      </div>

      {/* Floating Animated Shapes Background */}
      <div style={{ position: 'absolute', right: '5%', top: '10%', width: '400px', height: '400px', zIndex: 1, pointerEvents: 'none' }}>
        <AnimatedShape tool="pen" delay={0.2} className="shape-1" />
        <AnimatedShape tool="crop" delay={0.4} className="shape-2" />
        <AnimatedShape tool="effects" delay={0.6} className="shape-3" />
        <AnimatedShape tool="rotobrush" delay={0.8} className="shape-4" />
      </div>

      <style>{`
        .shape-1 { top: 0; left: 50%; }
        .shape-2 { top: 50%; left: 0; }
        .shape-3 { top: 40%; right: 0; }
        .shape-4 { bottom: 0; left: 40%; }
        
        @media (max-width: 900px) {
           h1 { font-size: 3rem !important; }
           .shape-1, .shape-2, .shape-3, .shape-4 { transform: scale(0.6) !important; }
           #hero { flex-direction: column; justify-content: center; padding-top: 6rem; }
           #hero > div:first-child { position: relative !important; left: auto !important; top: auto !important; width: 250px !important; height: 320px !important; margin: 0 auto 2rem auto; }
           #hero .container { justify-content: center !important; padding-right: 0 !important; text-align: left; }
           #hero .container h1 { left: 0 !important; }
           #hero .container > div { margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
