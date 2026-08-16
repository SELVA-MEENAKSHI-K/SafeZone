import React from 'react';
import { motion } from 'framer-motion';

/**
 * AwarenessGlow — ambient animated dark/orange-gold backdrop.
 * Drop this as the first child of any relatively-positioned section
 * to add soft drifting glows + a slow-rotating gold ring, without
 * interfering with content (pointer-events disabled, sits behind via z-0).
 */
export default function AwarenessGlow({ dense = false, fixed = false }) {
  const particles = dense
    ? [...Array(18)].map((_, i) => i)
    : [...Array(10)].map((_, i) => i);

  return (
    <div className={`pointer-events-none ${fixed ? 'fixed' : 'absolute'} inset-0 overflow-hidden z-0`}>
      {/* Large soft glows */}
      <motion.div
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-primary/25 blur-3xl animate-orb-pulse"
        aria-hidden="true"
      />
      <motion.div
        className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-gold/25 blur-3xl animate-orb-pulse"
        style={{ animationDelay: '1.4s' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-accent/20 blur-3xl animate-orb-pulse"
        style={{ animationDelay: '2.6s' }}
        aria-hidden="true"
      />

      {/* Slow-rotating dashed gold ring, awareness/"shield" motif */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full border border-dashed border-gold/15 animate-spin-slow" aria-hidden="true" />

      {/* Drifting gold particles */}
      {particles.map((i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold animate-particle-drift"
          style={{
            width: `${3 + (i % 3)}px`,
            height: `${3 + (i % 3)}px`,
            top: `${(i * 37) % 100}%`,
            left: `${(i * 53) % 100}%`,
            boxShadow: '0 0 6px rgba(212,175,55,0.8)',
            animationDelay: `${(i % 5) * 0.7}s`,
            animationDuration: `${5 + (i % 4)}s`,
          }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
