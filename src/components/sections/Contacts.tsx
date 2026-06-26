import { motion } from 'framer-motion';
import { Envelope, MapPin, DiscordLogo, InstagramLogo, Briefcase } from '@phosphor-icons/react';

export function Contacts() {
  return (
    <section id="contacts" style={{ backgroundColor: 'var(--surface-color)', position: 'relative', zIndex: 10 }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title" style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>Get In Touch</h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
            <motion.a
              href="mailto:brahimdjamel2005@gmail.com"
              className="glass-panel"
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '200px', flex: '1' }}
              whileHover={{ y: -10, borderColor: 'var(--primary-color)' }}
            >
              <Envelope size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Email</h3>
              <p style={{ opacity: 0.8 }}>brahimdjamel2005@gmail.com</p>
            </motion.a>

            <motion.a
              href="https://discord.com/users/969598658796478506" target="_blank" rel="noreferrer"
              className="glass-panel"
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '200px', flex: '1' }}
              whileHover={{ y: -10, borderColor: 'var(--primary-color)' }}
            >
              <DiscordLogo size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Discord</h3>
              <p style={{ opacity: 0.8 }}>@brahim_djamel</p>
            </motion.a>

            <motion.a
              href="https://instagram.com/brakh.mov" target="_blank" rel="noreferrer"
              className="glass-panel"
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '200px', flex: '1' }}
              whileHover={{ y: -10, borderColor: 'var(--primary-color)' }}
            >
              <InstagramLogo size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Instagram</h3>
              <p style={{ opacity: 0.8 }}>@brakh.mov</p>
            </motion.a>

            <motion.a
              href="https://www.fiverr.com/bra_kh" target="_blank" rel="noreferrer"
              className="glass-panel"
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '200px', flex: '1' }}
              whileHover={{ y: -10, borderColor: 'var(--primary-color)' }}
            >
              <Briefcase size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Fiverr</h3>
              <p style={{ opacity: 0.8 }}>Hire Me</p>
            </motion.a>

            <motion.div
              className="glass-panel"
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '200px', flex: '1' }}
              whileHover={{ y: -10, borderColor: 'var(--primary-color)' }}
            >
              <MapPin size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>From</h3>
              <p style={{ opacity: 0.8 }}>Algeria</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
