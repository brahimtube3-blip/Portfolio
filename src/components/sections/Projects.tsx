import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, Heart, X } from '@phosphor-icons/react';

// Import local videos
import mainVid from '../../vids/main.mp4';
import finalNoTalkVid from '../../vids/final_no_talk.mp4';
import reel6Vid from '../../vids/reel6.mp4';
import tamkeenVid from '../../vids/Tamkeen.mp4';
import reelRateVid from '../../vids/reel rate comment.mp4';
import finalProjVid from '../../vids/finalproj.mp4';

function ProjectCard({ project, index, onSelect }: { project: any, index: number, onSelect: (p: any) => void }) {
  const [likes, setLikes] = useState(Math.floor(Math.random() * 500) + 120);
  const [isLiked, setIsLiked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log('Autoplay prevented:', e));
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const toggleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <motion.div 
      className={`project-item-${index}`}
      style={{ 
        position: 'relative', 
        borderRadius: '8px', 
        overflow: 'hidden',
        cursor: 'pointer',
        breakInside: 'avoid',
        marginBottom: '0.5rem',
        width: '100%',
        display: 'inline-block',
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.1 }}
      whileHover="hover"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
    >
      <video 
        ref={videoRef}
        src={project.video} 
        muted // Always muted in grid
        loop
        playsInline
        style={{ width: '100%', height: 'auto', display: 'block', transition: 'transform 0.5s ease' }} 
        className="project-img"
      />
      
      {/* Like Button */}
      <div 
        style={{
          position: 'absolute', top: '16px', left: '16px', zIndex: 10,
          display: 'flex', alignItems: 'center', gap: '6px',
          background: 'rgba(0,0,0,0.6)', padding: '6px 12px', borderRadius: '20px',
          backdropFilter: 'blur(5px)', color: '#fff',
          transition: 'transform 0.2s ease',
        }}
        onClick={toggleLike}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        <Heart size={20} weight={isLiked ? "fill" : "regular"} color={isLiked ? "#ef4444" : "#fff"} />
        <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{likes}</span>
      </div>

      <motion.div 
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.4)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          opacity: 0,
          color: '#fff',
          pointerEvents: 'none', // ensures hover doesn't interfere with the like button
        }}
        variants={{
          hover: { opacity: 1 }
        }}
        transition={{ duration: 0.3 }}
      >
        <PlayCircle size={64} weight="light" color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
        <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{project.title}</h3>
        <p style={{ color: 'var(--primary-color)', fontWeight: '600' }}>{project.category}</p>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const allProjects = [
    { title: 'Cinematic Reel 2025', category: 'Showreel', video: mainVid, aspect: '16/9' },
    { title: 'Short Form Content', category: 'Reel', video: reelRateVid, aspect: '9/16' },
    { title: 'Brand Anthem', category: 'Commercial', video: finalNoTalkVid, aspect: '16/9' },
    { title: 'Dynamic Promo', category: 'Reel', video: reel6Vid, aspect: '9/16' },
    { title: 'Tamkeen Project', category: 'Commercial', video: tamkeenVid, aspect: '16/9' },
    { title: 'Client Testimonial', category: 'Reel', video: reelRateVid, aspect: '9/16' },
    { title: 'Final Project', category: 'Short Film', video: finalProjVid, aspect: '16/9' },
  ];

  const [visibleCount, setVisibleCount] = useState(4);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  // Prevent scrolling when modal is open
  if (selectedProject) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }

  return (
    <section id="projects" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title" style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>Featured Work</h2>
          
          <div id="projects-grid">
            <AnimatePresence>
              {allProjects.slice(0, visibleCount).map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} onSelect={setSelectedProject} />
              ))}
            </AnimatePresence>
          </div>

          {visibleCount < allProjects.length && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}>
              <button 
                className="btn-secondary" 
                onClick={() => setVisibleCount(prev => prev + 4)}
              >
                Show More Projects
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Fullscreen Video Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 1000,
              background: 'rgba(0,0,0,0.95)',
              backdropFilter: 'blur(10px)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
            }}
            onClick={() => setSelectedProject(null)}
          >
            <button 
              onClick={() => setSelectedProject(null)}
              style={{ position: 'absolute', top: '2rem', right: '2rem', background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', zIndex: 1010 }}
            >
              <X size={48} />
            </button>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              style={{ width: '90%', height: '80%', maxWidth: '1200px' }}
              onClick={(e) => e.stopPropagation()}
            >
              <video 
                src={selectedProject.video} 
                controls 
                autoPlay 
                style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        #projects-grid {
          column-count: 3;
          column-gap: 0.5rem;
        }
        @media (max-width: 1024px) {
          #projects-grid { column-count: 2; }
        }
        @media (max-width: 768px) {
          #projects-grid { column-count: 1; }
        }
        #projects-grid > div:hover .project-img {
          transform: scale(1.05);
        }
        .project-item-0 {
          column-span: all;
          margin-bottom: 0.5rem;
        }
      `}</style>
    </section>
  );
}
