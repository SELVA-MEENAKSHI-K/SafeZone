import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Bird, Sparkles, Clock, ShieldCheck } from 'lucide-react';
import GuardianTree from './GuardianTree';

const CHAPTERS = [
  {
    tag: 'VALLEY OF SILENCE',
    title: ['Recognize.', 'Speak Up.', 'Heal Together.'],
    desc: "Step onto the path. Every lesson you finish today lights the way for someone still walking in the dark.",
    statLabel: "Today's Safety Score",
    statValue: '82',
    statUnit: 'pts',
    statDelta: '+18% better than yesterday',
    quest: 'Complete the "Recognizing Ragging" lesson',
    questReward: 50,
    questDone: 0,
    questTotal: 1,
  },
  {
    tag: 'THE FIRST WARNING',
    title: ['Know the', 'Signs Before', 'They Escalate.'],
    desc: 'Ragging rarely starts loud. It starts with a joke that isn\u2019t funny, a task that isn\u2019t optional. Learn to spot it early.',
    statLabel: 'Modules Completed',
    statValue: '4/7',
    statUnit: '',
    statDelta: '+1 module this week',
    quest: 'Read "Types of Ragging" — 7 mins',
    questReward: 40,
    questDone: 0,
    questTotal: 1,
  },
  {
    tag: 'THE GUARDED ROOM',
    title: ['Your Voice', 'Is Your', 'Strongest Shield.'],
    desc: 'Understanding your rights turns fear into confidence. Every campus is legally bound to protect you.',
    statLabel: 'Rights Mastered',
    statValue: '3/5',
    statUnit: '',
    statDelta: 'Almost a Certified Advocate',
    quest: 'Review your Student Rights card',
    questReward: 30,
    questDone: 1,
    questTotal: 1,
  },
  {
    tag: 'THE CROSSROAD',
    title: ['Peer Pressure', 'Ends Where', 'Your No Begins.'],
    desc: 'Saying no is a skill, not a weakness. Practice the words now so they come easy when it matters.',
    statLabel: 'Peer Pressure Streak',
    statValue: '6 days',
    statUnit: '',
    statDelta: 'Personal best!',
    quest: 'Try the "How to Say No" scenario',
    questReward: 45,
    questDone: 0,
    questTotal: 1,
  },
  {
    tag: 'THE SAFE HARBOR',
    title: ['Report It.', 'Anonymously.', 'Fearlessly.'],
    desc: 'One tap connects you to your campus safety cell — no names required, action guaranteed within 24 hours.',
    statLabel: 'Reports Resolved (Campus)',
    statValue: '128',
    statUnit: '',
    statDelta: '+12 this month',
    quest: 'Explore the Secure Reporting flow',
    questReward: 35,
    questDone: 0,
    questTotal: 1,
  },
  {
    tag: 'THE FRIEND\u2019S PATH',
    title: ['Notice.', 'Reach Out.', 'Walk With Them.'],
    desc: 'You don\u2019t need the right words — you need to show up. Learn how to gently guide a friend toward help.',
    statLabel: 'Friends Supported',
    statValue: '2',
    statUnit: '',
    statDelta: 'Every one matters',
    quest: 'Read "Helping a Friend" — 8 mins',
    questReward: 50,
    questDone: 0,
    questTotal: 1,
  },
  {
    tag: 'DAWN OVER THE CAMPUS',
    title: ['Break the Cycle.', 'Become the', 'Certified Advocate.'],
    desc: 'You\u2019ve walked the full path. Now carry the light forward for the next student who needs it.',
    statLabel: 'Advocate Certificate',
    statValue: '92%',
    statUnit: '',
    statDelta: 'One lesson away',
    quest: 'Finish your final safety pledge',
    questReward: 100,
    questDone: 0,
    questTotal: 1,
  },
];

export default function AwarenessJourney() {
  const [chapter, setChapter] = useState(0);
  const total = CHAPTERS.length;
  const data = CHAPTERS[chapter];

  const goBack = () => setChapter((c) => Math.max(0, c - 1));
  const goForward = () => setChapter((c) => Math.min(total - 1, c + 1));

  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dayStr = now.toLocaleDateString([], { weekday: 'short', day: '2-digit' });

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-gold/15 shadow-2xl shadow-black/40">
      {/* ===== Cinematic dark + gold backdrop ===== */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_90%_at_50%_120%,#1a1206_0%,#0a0705_55%,#020202_100%)]" />
      {/* corridor light beams */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'conic-gradient(from 200deg at 30% 10%, transparent 0deg, rgba(249,115,22,0.10) 8deg, transparent 20deg, transparent 340deg, rgba(212,175,55,0.10) 352deg, transparent 360deg)',
        }}
      />
      {/* silhouette "trees / pillars" for depth */}
      <div className="absolute inset-0 flex justify-between px-2 opacity-50">
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className="w-6 sm:w-10 rounded-full bg-black/60 blur-md"
            style={{ height: `${55 + (i % 3) * 12}%`, marginTop: `${(i % 2) * 6}%` }}
          />
        ))}
      </div>
      {/* Guardian Tree — glowing painterly-style centerpiece, right side (visible on all screens) */}
      <GuardianTree className="absolute right-[-40px] sm:right-4 lg:right-10 top-0 h-full w-[160px] sm:w-[280px] lg:w-[360px] opacity-50 sm:opacity-90 pointer-events-none" />
      {/* golden dust particles */}
      {[...Array(16)].map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold animate-particle-drift"
          style={{
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
            top: `${(i * 29) % 100}%`,
            left: `${(i * 41) % 100}%`,
            opacity: 0.5,
            animationDelay: `${(i % 6) * 0.6}s`,
            animationDuration: `${7 + (i % 5)}s`,
          }}
        />
      ))}
      {/* vignette for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30" />

      {/* ===== Guardian mascot ===== */}
      <motion.div
        className="absolute top-10 right-10 sm:right-24 text-gold drop-shadow-[0_0_18px_rgba(212,175,55,0.55)]"
        animate={{ y: [0, -10, 0], x: [0, 6, 0], rotate: [0, 3, -3, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Bird className="w-10 h-10 sm:w-14 sm:h-14" strokeWidth={1.5} />
      </motion.div>

      {/* ===== Top bar: chapter breadcrumb + clock ===== */}
      <div className="relative z-10 flex items-center justify-between px-5 sm:px-8 pt-6">
        <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-gold-light/90 bg-black/40 border border-gold/20 rounded-full px-4 py-1.5 uppercase backdrop-blur-sm">
          Chapter {String(chapter + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} &middot; {data.tag}
        </span>
        <div className="hidden sm:flex items-center gap-2 text-[11px] font-medium text-white/70 bg-black/40 border border-white/10 rounded-full px-3.5 py-1.5 backdrop-blur-sm">
          <Clock className="w-3.5 h-3.5 text-gold" />
          {timeStr} &middot; {dayStr}
        </div>
      </div>

      {/* ===== Chapter dot rail (desktop) ===== */}
      <div className="hidden lg:flex flex-col gap-3 absolute left-5 top-1/2 -translate-y-1/2 z-10">
        {CHAPTERS.map((c, i) => (
          <button
            key={i}
            onClick={() => setChapter(i)}
            className="group flex items-center gap-2"
            aria-label={`Go to chapter ${i + 1}`}
          >
            <span
              className={`w-2 h-2 rounded-full transition-all ${
                i === chapter ? 'bg-gold scale-150 shadow-[0_0_8px_rgba(212,175,55,0.9)]' : 'bg-white/25 group-hover:bg-white/50'
              }`}
            />
          </button>
        ))}
      </div>

      {/* ===== Main content ===== */}
      <div className="relative z-10 px-6 sm:px-10 lg:px-16 pt-10 pb-8 min-h-[420px] sm:min-h-[460px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={chapter}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <h2
              className="text-3xl sm:text-5xl leading-[1.08] text-white/95 mb-4"
              style={{ fontFamily: "'Cormorant Garamond', 'Plus Jakarta Sans', serif" }}
            >
              {data.title.map((line, i) => (
                <span
                  key={i}
                  className={i === data.title.length - 1 ? 'block font-semibold text-gold-gradient' : 'block font-light text-white/80'}
                >
                  {line}
                </span>
              ))}
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-md">
              {data.desc}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Bottom row: stat + nav + quest card */}
        <div className="relative mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          {/* Stat block */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase mb-1">
              {data.statLabel}
            </p>
            <p className="text-4xl sm:text-5xl font-extrabold text-success leading-none">
              {data.statValue}
              {data.statUnit && <span className="text-lg font-semibold ml-1 text-success/80">{data.statUnit}</span>}
            </p>
            <p className="text-xs text-success/70 mt-1.5 font-medium">{data.statDelta}</p>
          </div>

          {/* Back / Walk Forward nav */}
          <div className="flex items-center gap-3 self-center">
            <button
              onClick={goBack}
              disabled={chapter === 0}
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/60 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors px-3 py-2"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            <button
              onClick={goForward}
              disabled={chapter === total - 1}
              className="flex items-center gap-2 bg-gradient-to-r from-primary to-gold text-black font-bold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl shadow-lg shadow-primary/30 hover:scale-[1.03] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Walk Forward <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ===== Floating quest card ===== */}
      <div className="absolute bottom-6 right-4 sm:right-8 z-10 w-[calc(100%-2rem)] sm:w-72 bg-black/55 border border-gold/20 rounded-2xl p-4 backdrop-blur-md shadow-xl">
        <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.15em] text-gold uppercase mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Today&apos;s Quest
        </div>
        <p className="text-sm text-white/85 font-medium leading-snug mb-3">{data.quest}</p>
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/40 font-medium">
            {data.questDone}/{data.questTotal} complete
          </span>
          <span className="flex items-center gap-1 text-gold font-bold">
            <ShieldCheck className="w-3.5 h-3.5" /> +{data.questReward} pts
          </span>
        </div>
      </div>
    </div>
  );
}
