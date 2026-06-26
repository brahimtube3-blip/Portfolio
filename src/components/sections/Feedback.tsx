import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';
import { Star } from '@phosphor-icons/react';

interface Comment {
  id: string;
  text: string;
  rating: number;
}

const staticComments = [
  { id: '1', text: 'Truly understood my vision and turned it into impactful video content. The results went beyond my expectations!', rating: 5 },
  { id: '2', text: 'He took the time to understand our goals and delivered editing that resonated perfectly with our audience.', rating: 5 },
  { id: '3', text: 'His editing skills are unmatched. Transformed raw footage into a high-performing, visually striking reel.', rating: 5 },
  { id: '4', text: 'As a small business owner, I appreciated how smooth and stress-free the whole process was.', rating: 5 },
  { id: '5', text: 'Color grading was on another level. The cinematic feel completely elevated our brand video.', rating: 5 },
  { id: '6', text: 'Fast delivery, great communication, and the transitions were absolutely smooth. Will hire again!', rating: 4 },
];

const avatarColors = ['#ff6b00', '#6366f1', '#22c55e', '#ec4899', '#f59e0b', '#14b8a6'];

export function Feedback() {
  const [comments, setComments] = useState<Comment[]>(staticComments);
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'comments'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (snapshot.empty) return;
      const comms: Comment[] = [];
      snapshot.forEach((doc) => {
        const d = doc.data();
        comms.push({ id: doc.id, text: d.text, rating: d.rating } as Comment);
      });
      setComments([...comms, ...staticComments]);
    }, () => {
      setComments(staticComments);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text) return;
    try {
      await addDoc(collection(db, 'comments'), { text, rating, createdAt: serverTimestamp() });
      setText(''); setRating(5); setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch {
      alert('Could not post comment. Check Firebase config.');
    }
  };

  const TestimonialCard = ({ comment, index }: { comment: Comment; index: number }) => (
    <motion.div
      className="bento-card dark-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <div style={{ display: 'flex', gap: '4px', marginBottom: '1rem' }}>
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={18} weight={i < comment.rating ? 'fill' : 'regular'} color="#a3e635" />
        ))}
      </div>
      <p style={{ marginBottom: '1.5rem', lineHeight: '1.6', flexGrow: 1 }}>{comment.text}</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{
          width: '38px', height: '38px', borderRadius: '50%',
          background: avatarColors[index % avatarColors.length],
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 'bold', color: '#fff', fontSize: '1rem',
          flexShrink: 0,
        }}>
          {String.fromCharCode(65 + (index % 26))}
        </div>
        <div>
          <h4 style={{ margin: 0, fontSize: '0.95rem' }}>Client #{String(index + 1).padStart(2, '0')}</h4>
          <span style={{ fontSize: '0.78rem', opacity: 0.6 }}>Verified Purchase</span>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="feedback" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            WHAT MY CLIENTS SAY
          </h2>
          <p style={{ opacity: 0.7, maxWidth: '600px', marginBottom: '3rem', lineHeight: '1.6' }}>
            Here's what my clients have shared about their experiences working with me.
            Their trust and satisfaction motivate me to keep delivering cinematic results.
          </p>

          <div className="bento-grid">
            {comments.slice(0, 3).map((c, i) => <TestimonialCard key={c.id} comment={c} index={i} />)}

            {/* White Metric Card */}
            <div className="bento-card white-card" style={{ gridRow: 'span 2', justifyContent: 'center' }}>
              <p style={{ opacity: 0.7, marginBottom: '1.5rem' }}>I've worked with 50+ happy clients</p>
              <h3 style={{ fontSize: '5rem', margin: '0 0 0.5rem', lineHeight: 1 }}>100%</h3>
              <p style={{ opacity: 0.7, fontWeight: 600 }}>Satisfaction Rate</p>
            </div>

            {/* Lime Card */}
            <div className="bento-card lime-card">
              <p style={{ opacity: 0.8, marginBottom: '1.5rem', color: '#1a1a1a' }}>My work helped clients grow their audience</p>
              <h3 style={{ fontSize: '5rem', margin: '0 0 0.5rem', lineHeight: 1, color: '#1a1a1a' }}>200%</h3>
              <p style={{ opacity: 0.8, color: '#1a1a1a', fontWeight: 600 }}>Growth</p>
            </div>

            {comments.slice(3, 6).map((c, i) => <TestimonialCard key={c.id} comment={c} index={i + 3} />)}
          </div>

          {/* Comment Form — no name field */}
          <div className="glass-panel" style={{ padding: '2.5rem', marginTop: '3rem', maxWidth: '600px', margin: '3rem auto 0' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Add Your Review</h3>

            {submitted ? (
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ color: '#22c55e', fontWeight: 600, fontSize: '1.1rem', textAlign: 'center', padding: '1rem' }}
              >
                ✓ Thank you for your feedback!
              </motion.p>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.4rem', margin: '0.25rem 0' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.div key={star} whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                      <Star
                        size={34}
                        weight={(hoverRating || rating) >= star ? 'fill' : 'regular'}
                        color="var(--primary-color)"
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(star)}
                      />
                    </motion.div>
                  ))}
                </div>
                <textarea
                  placeholder="Share your experience…"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  style={{
                    padding: '1rem', borderRadius: '10px',
                    border: '1px solid var(--border-color)',
                    background: 'transparent', color: 'var(--text-color)',
                    minHeight: '130px', fontFamily: 'inherit', fontSize: '1rem',
                    resize: 'vertical', outline: 'none',
                  }}
                  required
                />
                <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>

      <style>{`
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .bento-card {
          padding: 2rem;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
        }
        .dark-card {
          background-color: #1e1e1e;
          color: #fff;
        }
        [data-theme="light"] .dark-card {
          background-color: #f0f0f0;
          color: #111;
        }
        .white-card { background-color: #ffffff; color: #111; }
        .lime-card { background-color: #ccff66; color: #111; }
        @media (min-width: 1024px) {
          .bento-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </section>
  );
}
