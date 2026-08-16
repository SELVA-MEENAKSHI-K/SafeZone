import React from 'react';
import { useApp } from '../context/AppContext';
import AwarenessGlow from '../components/AwarenessGlow';
import { 
  ShieldCheck, 
  BookOpen, 
  Gamepad2, 
  AlertTriangle, 
  Award, 
  Bot, 
  ArrowRight,
  TrendingUp,
  FileSpreadsheet
} from 'lucide-react';

export default function Landing() {
  const { setCurrentView, t } = useApp();

  const features = [
    { title: "Learn & Watch", desc: "Access anti-ragging & anti-drug awareness resources.", icon: BookOpen, color: "text-orange-500 bg-orange-500/10" },
    { title: "Secure Reporting", desc: "Report incidents anonymously or identified with tracking.", icon: FileSpreadsheet, color: "text-emerald-500 bg-emerald-500/10" },
    { title: "Emergency Help", desc: "Instant SOS trigger and campus emergency hotlines.", icon: AlertTriangle, color: "text-danger bg-danger/10" },
    { title: "Gamified Learning", desc: "Play Safe Run & Safe Puzzle to test safety habits.", icon: Gamepad2, color: "text-orange-500 bg-orange-500/10" },
    { title: "Earn & Certify", desc: "Accumulate points to claim official safety certificates.", icon: Award, color: "text-amber-500 bg-amber-500/10" },
    { title: "Ask SafeAI", desc: "SaaS assistant answering campus guidelines responsively.", icon: Bot, color: "text-yellow-500 bg-yellow-500/10" },
  ];

  const steps = [
    { num: "01", title: "Learn", desc: "Read and watch verified safety information." },
    { num: "02", title: "Understand", desc: "Resolve myths, scenarios, and study policies." },
    { num: "03", title: "Practice", desc: "Engage in quiz labs and simulation games." },
    { num: "04", title: "Report", desc: "Securely file details when safety is breached." },
    { num: "05", title: "Stay Safe", desc: "Empower yourself and friends as a Certified Advocate." },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkbg text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
      
      {/* Header */}
      <header className="px-6 lg:px-16 h-20 flex items-center justify-between border-b border-slate-200/60 dark:border-gold/15 bg-white/40 dark:bg-darkbg/40 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-primary/20 to-gold/20 p-2 rounded-xl text-gold shadow-inner shadow-gold/10 animate-pulse-safe">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {t('appName')}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCurrentView('login')}
            className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white transition-colors"
          >
            Sign In
          </button>
          <button
            onClick={() => setCurrentView('signup')}
            className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 lg:px-16 pt-16 pb-20 flex flex-col items-center text-center overflow-hidden">
        {/* Animated ambient glow + drifting gold particles */}
        <AwarenessGlow />

        <div className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-6 inline-flex items-center gap-2 relative z-10">
          <TrendingUp className="w-3.5 h-3.5" />
          Empowering Student Well-being
        </div>

        <h1 className="relative z-10 text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl leading-[1.1] mb-6">
          Stay Aware. <span className="text-gold-gradient">Stay Safe.</span> Stay Connected.
        </h1>
        
        <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed mb-10">
          SafeZone 360 empowers college students with interactive safety modules, confidential reporting paths, immediate SOS actions, gamified challenges, and AI-powered safety advice.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => setCurrentView('signup')}
            className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-2xl font-bold text-base shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <span>Create Free Account</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentView('login')}
            className="w-full sm:w-auto border border-slate-300 dark:border-slate-700 bg-white/50 dark:bg-[#100b06]/50 hover:bg-slate-100 dark:hover:bg-[#241a0e] text-slate-700 dark:text-slate-200 px-8 py-3.5 rounded-2xl font-semibold text-base transition-all"
          >
            Explore SafeZone
          </button>
        </div>

        {/* Dashboard Preview Mockup Card */}
        <div className="mt-16 w-full max-w-4xl bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-3 sm:p-5 rounded-3xl shadow-2xl relative">
          <div className="bg-slate-100 dark:bg-[#100b06]/80 rounded-2xl p-6 text-left border border-slate-200/50 dark:border-gold/15 flex flex-col md:flex-row gap-8">
            <div className="flex-1 space-y-4">
              <div className="h-6 w-32 bg-primary/20 rounded-full animate-pulse" />
              <div className="h-10 w-3/4 bg-slate-300 dark:bg-slate-700 rounded-xl" />
              <div className="h-4 w-full bg-slate-200 dark:bg-[#1c140b] rounded" />
              <div className="h-4 w-5/6 bg-slate-200 dark:bg-[#1c140b] rounded" />
              <div className="flex gap-3 pt-2">
                <div className="h-9 w-24 bg-primary/80 rounded-lg" />
                <div className="h-9 w-24 bg-slate-300 dark:bg-slate-700 rounded-lg" />
              </div>
            </div>
            <div className="w-full md:w-64 flex flex-col items-center justify-center p-6 bg-white dark:bg-darkbg-card rounded-2xl border border-slate-100 dark:border-gold/15">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-95" viewBox="0 0 36 36">
                  <path className="text-slate-200 dark:text-slate-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-primary" strokeDasharray="82, 100" strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div className="absolute text-center">
                  <span className="text-2xl font-extrabold text-slate-800 dark:text-white">82%</span>
                  <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wide">Safety Score</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why SafeZone 360 */}
      <section className="px-6 lg:px-16 py-20 bg-slate-100/50 dark:bg-[#100b06]/30 border-y border-slate-200/50 dark:border-gold/15">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
            Why SafeZone 360?
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
            We deliver visual safety technologies crafted to secure campus welfare, raise awareness, and make emergency procedures instantly actionable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div 
                key={idx} 
                className="bg-white dark:bg-darkbg-card border border-slate-200/60 dark:border-gold/15/60 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`p-3 rounded-xl w-fit mb-4 ${feat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{feat.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 lg:px-16 py-20">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Empowering students in five straightforward, structured milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-darkbg-card border border-slate-200/50 dark:border-gold/15/50 p-6 rounded-2xl relative overflow-hidden"
            >
              <span className="text-4xl font-extrabold text-primary/10 dark:text-primary/5 absolute right-4 top-2">
                {step.num}
              </span>
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-4 mb-2">{step.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Features / CTA */}
      <section className="px-6 lg:px-16 py-20 bg-gradient-to-r from-primary to-secondary text-white relative overflow-hidden rounded-t-[2.5rem] mt-auto">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="relative text-center max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 leading-tight">
            Your safety starts with awareness.
          </h2>
          <p className="text-white/80 text-sm sm:text-base max-w-lg mb-8 leading-relaxed">
            Take control of your student life by engaging in verified, campus-approved safety lessons and secure feedback reports.
          </p>
          <button
            onClick={() => setCurrentView('signup')}
            className="bg-white text-primary hover:bg-slate-100 font-extrabold px-8 py-3.5 rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all text-base"
          >
            Enter SafeZone 360
          </button>
        </div>
      </section>

    </div>
  );
}
