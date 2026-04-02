import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  intensity?: 'low' | 'medium' | 'high';
  continuous?: boolean;
}

export default function GlitchText({
  text,
  className = '',
  as: Component = 'span',
  intensity = 'medium',
  continuous = false,
}: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(continuous);
  const [glitchKey, setGlitchKey] = useState(0);

  useEffect(() => {
    if (continuous) return;

    const triggerGlitch = () => {
      setIsGlitching(true);
      setGlitchKey(prev => prev + 1);
      setTimeout(() => setIsGlitching(false), 300);
    };

    // Random glitch intervals
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        triggerGlitch();
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [continuous]);

  const intensityConfig = {
    low: { offset: 1, opacity: 0.5 },
    medium: { offset: 2, opacity: 0.7 },
    high: { offset: 4, opacity: 0.9 },
  };

  const config = intensityConfig[intensity];

  return (
    <motion.span
      className={`relative inline-block ${className}`}
      onMouseEnter={() => !continuous && setIsGlitching(true)}
      onMouseLeave={() => !continuous && setIsGlitching(false)}
    >
      {/* Main text */}
      <Component className="relative z-10">
        {text}
      </Component>

      {/* Red glitch layer */}
      {isGlitching && (
        <motion.span
          key={`red-${glitchKey}`}
          className="absolute inset-0 text-red-600 pointer-events-none"
          initial={{ opacity: 0, x: 0 }}
          animate={{
            opacity: [0, config.opacity, 0, config.opacity, 0],
            x: [0, config.offset, -config.offset, config.offset, 0],
          }}
          transition={{ duration: 0.3 }}
          aria-hidden
        >
          {text}
        </motion.span>
      )}

      {/* Cyan glitch layer */}
      {isGlitching && (
        <motion.span
          key={`cyan-${glitchKey}`}
          className="absolute inset-0 text-cyan-400 pointer-events-none"
          initial={{ opacity: 0, x: 0 }}
          animate={{
            opacity: [0, config.opacity, 0, config.opacity, 0],
            x: [0, -config.offset, config.offset, -config.offset, 0],
          }}
          transition={{ duration: 0.3, delay: 0.05 }}
          aria-hidden
        >
          {text}
        </motion.span>
      )}

      {/* Scanline effect */}
      {isGlitching && (
        <motion.span
          key={`scan-${glitchKey}`}
          className="absolute inset-0 overflow-hidden pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 0.3 }}
          aria-hidden
        >
          <span 
            className="absolute inset-0 bg-gradient-to-b from-transparent via-red-600/20 to-transparent"
            style={{ 
              animation: 'scanline 0.3s linear',
              height: '4px',
            }}
          />
        </motion.span>
      )}
    </motion.span>
  );
}
