
import { motion } from 'framer-motion';
import { PenNib, Crop, MagicWand, PaintBrush } from '@phosphor-icons/react';

interface AnimatedShapeProps {
  tool: 'pen' | 'crop' | 'effects' | 'rotobrush';
  delay?: number;
  className?: string;
}

export function AnimatedShape({ tool, delay = 0, className = '' }: AnimatedShapeProps) {
  const getIcon = () => {
    switch (tool) {
      case 'pen': return <PenNib size={48} weight="duotone" color="var(--primary-color)" />;
      case 'crop': return <Crop size={48} weight="duotone" color="var(--primary-color)" />;
      case 'effects': return <MagicWand size={48} weight="duotone" color="var(--primary-color)" />;
      case 'rotobrush': return <PaintBrush size={48} weight="duotone" color="var(--primary-color)" />;
      default: return null;
    }
  };

  return (
    <motion.div
      className={`glass-panel ${className}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100px',
        height: '100px',
        borderRadius: '24px',
        position: 'absolute'
      }}
      initial={{ opacity: 0, scale: 0.5, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay,
        type: "spring",
        bounce: 0.4
      }}
      whileHover={{ scale: 1.1, rotate: 10 }}
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: "easeInOut",
          delay
        }}
      >
        {getIcon()}
      </motion.div>
    </motion.div>
  );
}
