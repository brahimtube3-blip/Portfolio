import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Hero } from './components/sections/Hero';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Timeline } from './components/sections/Timeline';
import { Feedback } from './components/sections/Feedback';
import { Contacts } from './components/sections/Contacts';
import { SectionNav } from './components/ui/SectionNav';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'experience', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'timeline', label: 'Process' },
  { id: 'feedback', label: 'Reviews' },
  { id: 'contacts', label: 'Contact' },
];

// Animated background circles
function FloatingCircles() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: -1, overflow: 'hidden', pointerEvents: 'none' }}>
      {/* Gradient base */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, var(--bg-color) 0%, var(--surface-color) 50%, var(--bg-color) 100%)'
      }} />
      {/* Floating glowing circles */}
      {[
        { w: 500, h: 500, top: '-10%', left: '-10%', color: 'rgba(255,107,0,0.07)', dur: 18 },
        { w: 350, h: 350, top: '30%', right: '-5%', color: 'rgba(255,107,0,0.05)', dur: 22 },
        { w: 250, h: 250, bottom: '10%', left: '20%', color: 'rgba(255,133,51,0.06)', dur: 15 },
        { w: 400, h: 400, bottom: '20%', right: '10%', color: 'rgba(255,107,0,0.04)', dur: 28 },
        { w: 200, h: 200, top: '60%', left: '5%', color: 'rgba(255,200,100,0.05)', dur: 20 },
      ].map((circle, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: circle.w,
            height: circle.h,
            top: circle.top,
            left: (circle as any).left,
            right: (circle as any).right,
            bottom: (circle as any).bottom,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${circle.color}, transparent 70%)`,
            filter: 'blur(40px)',
          }}
          animate={{
            y: [0, -40, 0, 30, 0],
            x: [0, 20, -20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: circle.dur,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 1.5,
          }}
        />
      ))}
      {/* Subtle grid overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,107,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.03) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />
    </div>
  );
}

function EditingBackground() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100vh', pointerEvents: 'none', zIndex: 0 }}>
      {/* Top Left Layers & Pointer */}
      <div style={{ position: 'absolute', top: '2rem', left: '2rem', opacity: 0.15 }}>
         <svg width="250" height="120" viewBox="0 0 250 120">
           {/* Playhead */}
           <path d="M 60 0 L 70 10 L 70 120 L 60 120 Z" fill="rgba(255,255,255,0.05)" />
           <polygon points="60,0 70,0 70,10 65,15 60,10" fill="var(--primary-color)" />
           <line x1="65" y1="15" x2="65" y2="120" stroke="var(--primary-color)" strokeWidth="2" />
           
           {/* Tracks */}
           <rect x="10" y="25" width="100" height="15" rx="3" fill="#6366f1" />
           <rect x="115" y="25" width="80" height="15" rx="3" fill="#22c55e" />
           <rect x="50" y="50" width="140" height="15" rx="3" fill="#ec4899" />
           <rect x="20" y="75" width="60" height="15" rx="3" fill="#f59e0b" />
           <rect x="85" y="75" width="120" height="15" rx="3" fill="#14b8a6" />
           <rect x="40" y="100" width="90" height="15" rx="3" fill="#8b5cf6" />
         </svg>
      </div>

      {/* Timecode Top Right */}
      <div style={{ position: 'absolute', top: '3rem', right: '3rem', opacity: 0.1, fontFamily: 'monospace', fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
        00:00:05:24
      </div>
    </div>
  );
}

function App() {
  useEffect(() => {
    // Scroll to top on page reload
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <FloatingCircles />
      <EditingBackground />
      <SectionNav sections={sections} />

      <Hero />
      <Experience />
      <Projects />
      <Timeline />
      <Feedback />
      <Contacts />

      <footer style={{ padding: '2rem 0', textAlign: 'center', borderTop: '1px solid var(--border-color)', position: 'relative', zIndex: 10, backgroundColor: 'var(--bg-color)' }}>
        <p style={{ opacity: 0.6 }}>© 2026 Brahim Djamel. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
