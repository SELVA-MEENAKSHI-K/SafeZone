import React from 'react';
import { motion } from 'framer-motion';

/**
 * GuardianTree — an illustrated glowing gold "tree of protection" centerpiece,
 * echoing a painterly chapter-book visual but built from animated SVG so it
 * needs no external art assets. A shield glows at the heart of the canopy —
 * safety growing at the center of the community, instead of a carbon tree.
 */
export default function GuardianTree({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 420 520"
      className={className}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <defs>
        <radialGradient id="gt-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6da" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#f5d05a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gt-trunk" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3a2a12" />
          <stop offset="100%" stopColor="#160f08" />
        </linearGradient>
        <radialGradient id="gt-ground" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d4af37" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ground glow */}
      <ellipse cx="210" cy="470" rx="150" ry="24" fill="url(#gt-ground)" />

      {/* Roots */}
      <g stroke="url(#gt-trunk)" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.85">
        <path d="M210 460 Q170 445 140 465" />
        <path d="M210 460 Q250 445 282 466" />
        <path d="M210 460 Q195 448 178 462" />
        <path d="M210 460 Q225 448 244 462" />
      </g>

      {/* Trunk */}
      <path
        d="M210 460 C205 400 208 340 198 300 C190 265 195 230 210 195 C225 230 230 265 222 300 C212 340 215 400 210 460 Z"
        fill="url(#gt-trunk)"
      />

      {/* Branches */}
      <g stroke="url(#gt-trunk)" strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M206 260 Q150 235 110 175" />
        <path d="M214 250 Q270 220 305 165" />
        <path d="M204 210 Q160 170 130 115" />
        <path d="M216 205 Q260 165 288 110" />
        <path d="M210 195 Q210 140 210 90" />
      </g>

      {/* Canopy glow blooms (leaves) */}
      {[
        [110, 172, 34], [305, 162, 30], [130, 112, 26], [288, 108, 26],
        [210, 88, 40], [170, 140, 22], [252, 140, 22], [210, 150, 30],
      ].map(([cx, cy, r], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="url(#gt-core)"
          animate={{ opacity: [0.55, 0.95, 0.55], scale: [1, 1.08, 1] }}
          transition={{ duration: 4 + (i % 3), repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}

      {/* Glowing shield — heart of the tree */}
      <motion.g
        animate={{ opacity: [0.8, 1, 0.8], scale: [1, 1.06, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '210px 150px' }}
      >
        <circle cx="210" cy="150" r="58" fill="url(#gt-core)" />
        <path
          d="M210 118 L235 130 V156 C235 176 224 190 210 198 C196 190 185 176 185 156 V130 Z"
          fill="none"
          stroke="#fff6da"
          strokeWidth="3"
          opacity="0.9"
        />
        <path
          d="M198 152 L207 161 L224 141"
          fill="none"
          stroke="#fff6da"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.95"
        />
      </motion.g>

      {/* Fireflies */}
      {[...Array(10)].map((_, i) => (
        <motion.circle
          key={`f-${i}`}
          cx={90 + (i * 27) % 260}
          cy={80 + (i * 41) % 340}
          r={1.6 + (i % 2)}
          fill="#f5d05a"
          animate={{ opacity: [0.2, 0.9, 0.2], cy: [`${80 + (i * 41) % 340}`, `${60 + (i * 41) % 340}`, `${80 + (i * 41) % 340}`] }}
          transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
        />
      ))}
    </motion.svg>
  );
}
