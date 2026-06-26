import { motion } from 'framer-motion';

// Inline SVG icons for real program logos
const PremiereSVG = () => (
  <svg viewBox="0 0 48 48" width="48" height="48">
    <rect width="48" height="48" rx="10" fill="#00005B" />
    <text x="24" y="32" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#9999FF">Pr</text>
  </svg>
);
const AfterEffectsSVG = () => (
  <svg viewBox="0 0 48 48" width="48" height="48">
    <rect width="48" height="48" rx="10" fill="#00005B" />
    <text x="24" y="32" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#9999FF">Ae</text>
  </svg>
);
const PhotoshopSVG = () => (
  <svg viewBox="0 0 48 48" width="48" height="48">
    <rect width="48" height="48" rx="10" fill="#001E36" />
    <text x="24" y="32" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#31A8FF">Ps</text>
  </svg>
);
const IllustratorSVG = () => (
  <svg viewBox="0 0 48 48" width="48" height="48">
    <rect width="48" height="48" rx="10" fill="#330000" />
    <text x="24" y="32" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#FF7C00">Ai</text>
  </svg>
);
const BlenderSVG = () => (
  <img src="/blender-icon.png" alt="Blender 3D" style={{ width: 48, height: 48, objectFit: 'contain' }} />
);
const ElevenSVG = () => (
  <svg viewBox="0 0 48 48" width="48" height="48">
    <rect width="48" height="48" rx="10" fill="#111" />
    <rect x="14" y="10" width="6" height="28" rx="3" fill="white" />
    <rect x="28" y="10" width="6" height="28" rx="3" fill="white" />
  </svg>
);
const MidjourneySVG = () => (
  <svg viewBox="0 0 48 48" width="48" height="48">
    <rect width="48" height="48" rx="10" fill="#0a0a0a" />
    <path d="M8 36 L24 12 L40 36" stroke="white" strokeWidth="3" fill="none" strokeLinejoin="round" />
    <path d="M16 28 L32 28" stroke="white" strokeWidth="2" />
  </svg>
);
const RunwaySVG = () => (
  <svg viewBox="0 0 48 48" width="48" height="48">
    <rect width="48" height="48" rx="10" fill="#0a0a0a" />
    <text x="24" y="30" textAnchor="middle" fontSize="14" fontWeight="bold" fill="white">RML</text>
  </svg>
);

export function Experience() {
  const adobeGroup = [
    { name: 'Premiere Pro', years: 5, Icon: PremiereSVG },
    { name: 'After Effects', years: 2, Icon: AfterEffectsSVG },
    { name: 'Photoshop', years: 2, Icon: PhotoshopSVG },
    { name: 'Illustrator', years: 2, Icon: IllustratorSVG },
  ];
  const blenderGroup = [
    { name: 'Blender 3D', years: 3, Icon: BlenderSVG },
  ];
  const aiGroup = [
    { name: 'ElevenLabs', years: 2, Icon: ElevenSVG },
    { name: 'Midjourney', years: 2, Icon: MidjourneySVG },
    { name: 'RunwayML', years: 1, Icon: RunwaySVG },
  ];
  const SoftwareCard = ({ item, delay }: { item: { name: string; years: number; Icon: () => React.ReactElement }; delay: number }) => (
    <motion.div
      className="glass-panel"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden', cursor: 'default', minHeight: '180px' }}
      initial={{ opacity: 0, y: 30, scale: 0.85 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, type: 'spring', bounce: 0.3 }}
      whileHover={{ scale: 1.05, borderColor: 'var(--primary-color)', boxShadow: '0 0 40px rgba(255,107,0,0.3)' }}
    >
      <div style={{ marginBottom: '0.75rem' }}><item.Icon /></div>
      <h3 style={{ fontSize: '1rem', marginBottom: '0.4rem', fontWeight: 700 }}>{item.name}</h3>
      <p style={{ opacity: 0.6, fontSize: '0.85rem' }}>{item.years} Years</p>
      <div style={{ width: '100%', height: '3px', background: 'var(--border-color)', borderRadius: '2px', marginTop: '0.75rem' }}>
        <motion.div style={{ height: '100%', background: 'var(--primary-color)', borderRadius: '2px', originX: 0 }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: item.years / 7 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.2 }}
        />
      </div>
    </motion.div>
  );

  const GroupLabel = ({ label, badge, color }: { label: string; badge: string; color: string }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
      <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>{label}</span>
      <span style={{ background: color, color: '#fff', fontSize: '0.7rem', padding: '2px 10px', borderRadius: '20px', fontWeight: 600 }}>{badge}</span>
    </div>
  );

  return (
    <section id="experience" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
          <h2 className="section-title" style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>Software Expertise</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            <div>
              <GroupLabel label="Adobe Creative Cloud" badge="4 Tools" color="var(--primary-color)" />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1.5rem' }}>
                {adobeGroup.map((item, i) => <SoftwareCard key={i} item={item} delay={i * 0.1} />)}
              </div>
            </div>
            <div>
              <GroupLabel label="3D Design" badge="Featured" color="#ea7600" />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 280px))', gap: '1.5rem' }}>
                {blenderGroup.map((item, i) => <SoftwareCard key={i} item={item} delay={i * 0.1} />)}
              </div>
            </div>
            <div>
              <GroupLabel label="AI Services" badge="3 Tools" color="#6366f1" />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1.5rem' }}>
                {aiGroup.map((item, i) => <SoftwareCard key={i} item={item} delay={i * 0.1} />)}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
