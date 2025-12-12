'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface WaveformProps {
  data: number[];
  color: string;
  isPlaying: boolean;
}

export function Waveform({ data, color, isPlaying }: WaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const barWidth = width / data.length;
      const centerY = height / 2;

      data.forEach((value, index) => {
        const x = index * barWidth;
        const barHeight = value * height * 0.8;
        
        // Add animation offset for playing state
        const animatedHeight = isPlaying 
          ? barHeight * (0.8 + Math.sin((index + offsetRef.current) * 0.3) * 0.2)
          : barHeight;

        // Gradient effect
        const gradient = ctx.createLinearGradient(x, centerY - animatedHeight / 2, x, centerY + animatedHeight / 2);
        gradient.addColorStop(0, `${color}80`);
        gradient.addColorStop(0.5, color);
        gradient.addColorStop(1, `${color}80`);

        ctx.fillStyle = gradient;
        ctx.fillRect(
          x + barWidth * 0.2,
          centerY - animatedHeight / 2,
          barWidth * 0.6,
          animatedHeight
        );
      });

      if (isPlaying) {
        offsetRef.current += 0.1;
        animationRef.current = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [data, color, isPlaying]);

  return (
    <motion.canvas
      ref={canvasRef}
      className="w-full h-full"
      width={200}
      height={80}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    />
  );
}
