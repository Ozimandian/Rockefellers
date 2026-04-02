import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface StarfieldIntroProps {
  onEnter: () => void;
}

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
}

export default function StarfieldIntro({ onEnter }: StarfieldIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showContent, setShowContent] = useState<boolean>(false);
  const [isExiting, setIsExiting] = useState(false);
  const starsRef = useRef<Star[]>([]);
  const animationRef = useRef<number | null>(null);
  const speedRef = useRef(2);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize stars
    const starCount = 800;
    starsRef.current = [];
    for (let i = 0; i < starCount; i++) {
      starsRef.current.push({
        x: (Math.random() - 0.5) * canvas.width * 2,
        y: (Math.random() - 0.5) * canvas.height * 2,
        z: Math.random() * 2000,
        size: Math.random() * 2 + 0.5,
      });
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      starsRef.current.forEach((star) => {
        star.z -= speedRef.current;

        if (star.z <= 0) {
          star.x = (Math.random() - 0.5) * canvas.width * 2;
          star.y = (Math.random() - 0.5) * canvas.height * 2;
          star.z = 2000;
        }

        const scale = 1000 / (1000 + star.z);
        const x = centerX + star.x * scale;
        const y = centerY + star.y * scale;
        const size = star.size * scale;

        const brightness = Math.min(1, (2000 - star.z) / 1000);
        const alpha = brightness * (0.5 + Math.random() * 0.5);

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();

        // Draw trail
        if (speedRef.current > 5) {
          const trailLength = speedRef.current * 2;
          const prevX = centerX + star.x * (1000 / (1000 + star.z + trailLength));
          const prevY = centerY + star.y * (1000 / (1000 + star.z + trailLength));
          
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(prevX, prevY);
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.3})`;
          ctx.lineWidth = size * 0.5;
          ctx.stroke();
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Show content after a delay
    setTimeout(() => setShowContent(true), 1000);

    // Increase speed over time
    const speedInterval = setInterval(() => {
      if (speedRef.current < 20 && !isExiting) {
        speedRef.current += 0.5;
      }
    }, 100);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      clearInterval(speedInterval);
    };
  }, [isExiting]);

  const handleEnter = () => {
    setIsExiting(true);
    speedRef.current = 50;
    setTimeout(() => {
      onEnter();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black z-50">
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
      />
      
      <AnimatePresence>
        {showContent && !isExiting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="relative">
                <h1 
                  className="text-6xl md:text-8xl font-black tracking-wider text-white mb-4"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  <span className="glitch-text" data-text="ROCKEFELLERS">
                    ROCKEFELLERS
                  </span>
                </h1>
                <motion.div
                  className="absolute -inset-4 bg-red-600/20 blur-3xl -z-10"
                  animate={{ 
                    opacity: [0.3, 0.6, 0.3],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-xl md:text-2xl text-red-500 tracking-[0.3em] uppercase"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                Academy
              </motion.p>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-gray-400 text-sm md:text-base tracking-widest mb-12"
            >
              ОТДЕЛ №1 • ЦИФРОВОЙ ДИАЛОГ
            </motion.p>

            {/* Enter Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              onClick={handleEnter}
              className="group relative px-12 py-4 bg-transparent border-2 border-red-600 text-white text-lg uppercase tracking-[0.2em] overflow-hidden transition-all duration-300 hover:border-red-500"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              <span className="relative z-10 group-hover:text-white transition-colors">
                Войти в систему
              </span>
              <motion.div
                className="absolute inset-0 bg-red-600"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <div className="absolute inset-0 bg-red-600/20 animate-pulse-glow" />
            </motion.button>

            {/* Decorative elements */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 text-xs text-gray-600 tracking-widest"
            >
              <span className="mono">SYSTEM://INITIALIZING...</span>
            </motion.div>

            {/* Corner decorations */}
            <div className="absolute top-10 left-10 w-20 h-20 border-l-2 border-t-2 border-red-600/50" />
            <div className="absolute top-10 right-10 w-20 h-20 border-r-2 border-t-2 border-red-600/50" />
            <div className="absolute bottom-10 left-10 w-20 h-20 border-l-2 border-b-2 border-red-600/50" />
            <div className="absolute bottom-10 right-10 w-20 h-20 border-r-2 border-b-2 border-red-600/50" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Speed lines effect when exiting */}
      {isExiting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle, transparent 0%, rgba(220, 38, 38, 0.3) 100%)',
          }}
        />
      )}
    </div>
  );
}
