import { useMemo } from 'react';
import { motion } from 'motion/react';

interface FloatingHeartsProps {
  mode?: 'cover' | 'subtle' | 'celebration';
  burstKey?: number;
  lightTone?: boolean;
}

interface HeartSeed {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  opacity: number;
  filled: boolean;
  rotation: number;
}

export function FloatingHearts({
  mode = 'cover',
  burstKey = 0,
  lightTone = true,
}: FloatingHeartsProps) {
  const count = mode === 'cover' ? 24 : mode === 'celebration' ? 28 : 8;

  const hearts = useMemo<HeartSeed[]>(() => {
    const items: HeartSeed[] = [];
    for (let i = 0; i < count; i++) {
      const seed = (i + 1) * 43 + burstKey * 23;
      const left = ((seed * 19) % 92) + 4;
      const size = mode === 'cover' ? 11 + (seed % 16) : 10 + (seed % 13);
      const duration = mode === 'celebration' ? 5.5 + (seed % 4) : 7.5 + (seed % 7);
      const delay = mode === 'celebration' ? (i % 8) * 0.18 : (i % 12) * 0.65;
      const sway = (seed % 2 === 0 ? 1 : -1) * (12 + (seed % 22));
      const opacity =
        mode === 'cover' || mode === 'celebration'
          ? 0.24 + (seed % 5) * 0.08
          : 0.12 + (seed % 4) * 0.04;
      const filled = i % 3 !== 0;
      const rotation = (seed % 2 === 0 ? 1 : -1) * (8 + (seed % 18));
      items.push({ id: i, left, size, duration, delay, sway, opacity, filled, rotation });
    }
    return items;
  }, [count, mode, burstKey]);

  const fillCol = lightTone ? '#E9B7C5' : '#A43150';
  const strokeCol = lightTone ? '#F2D0B6' : '#9B2847';

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
      aria-hidden="true"
    >
      {hearts.map((heart) => (
        <motion.div
          key={`${mode}-${burstKey}-${heart.id}`}
          initial={{
            y: '105%',
            x: 0,
            opacity: 0,
            rotate: heart.rotation,
            scale: 0.72,
          }}
          animate={{
            y: '-12%',
            x: [0, heart.sway, -heart.sway * 0.6, heart.sway * 0.35, 0],
            opacity: [0, heart.opacity, heart.opacity, heart.opacity * 0.75, 0],
            rotate: [heart.rotation, -heart.rotation, heart.rotation * 0.6],
            scale: [0.72, 1, 1.06, 0.9],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: `${heart.left}%`,
            bottom: 0,
            width: heart.size,
            height: heart.size,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill={heart.filled ? fillCol : 'none'}
            stroke={strokeCol}
            strokeWidth={heart.filled ? 0 : 1.35}
            className="w-full h-full drop-shadow-[0_2px_6px_rgba(233,183,197,0.35)]"
          >
            <path d="M12 20.6C12 20.6 3.5 15.1 3.5 8.9C3.5 5.9 5.8 3.8 8.5 3.8C10.1 3.8 11.4 4.6 12 5.9C12.6 4.6 13.9 3.8 15.5 3.8C18.2 3.8 20.5 5.9 20.5 8.9C20.5 15.1 12 20.6 12 20.6Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
