import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      if (target && target.closest('a, button, [role="button"], input, textarea')) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[90] h-8 w-8 rounded-full border border-blue-400/50 mix-blend-screen"
        animate={{
          x: pos.x - 16,
          y: pos.y - 16,
          scale: isPointer ? 1.5 : 1,
          borderColor: isPointer ? 'rgba(139, 92, 246, 0.85)' : 'rgba(59, 130, 246, 0.45)',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28, mass: 0.4 }}
      />
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[90] h-1.5 w-1.5 rounded-full bg-blue-400"
        animate={{
          x: pos.x - 3,
          y: pos.y - 3,
          scale: isPointer ? 0.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 900, damping: 35 }}
      />
    </>
  );
}
