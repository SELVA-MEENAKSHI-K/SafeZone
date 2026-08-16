import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import AwarenessGlow from '../components/AwarenessGlow';
import GuardianTree from '../components/GuardianTree';
import { 
  FileEdit, 
  AlertTriangle, 
  Gamepad2, 
  Bot, 
  BookOpen, 
  Sparkles, 
  Share2, 
  ChevronRight, 
  Award,
  Video
} from 'lucide-react';

export default function Dashboard() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    resizeCanvas();
    
    // Add resize listener
    const observer = new ResizeObserver(() => resizeCanvas());
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }
    
    const particles = [];
    const particleCount = 24;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * 800,
        y: Math.random() * 200,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1
      });
    }
    
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update coordinates to fit current canvas size
      for (let p of particles) {
        if (p.x > canvas.width) p.x = Math.random() * canvas.width;
        if (p.y > canvas.height) p.y = Math.random() * canvas.height;
      }

      // Draw connection lines
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.28)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      
      // Draw nodes
      ctx.fillStyle = 'rgba(245, 208, 106, 0.85)';
      for (let p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }
      
      animationFrameId = requestAnimationFrame(draw);
    };
    
    draw();
    
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  const { 
    user, 
    setCurrentView, 
    setActiveTab, 
    setProfileActiveTab,
    setIsSafeAIOpen, 
    showToast,
    speakText,
    t 
  } = useApp();

  const handleQuickAction = (action) => {
    if (action === 'report') {
      setActiveTab('report');
    } else if (action === 'sos') {
      setActiveTab('help');
    } else if (action === 'play') {
      setActiveTab('play');
    } else if (action === 'ai') {
      setIsSafeAIOpen(true);
    }
  };

  // Mock incomplete tasks
  const continueItems = [
    { title: "Anti-Ragging Rights", type: "Topic", progress: 75, icon: BookOpen, color: "text-orange-500 bg-orange-50" },
    { title: "Campus Safety 101", type: "Video", progress: 40, icon: Video, color: "text-red-500 bg-red-50" },
    { title: "Drug Abuse Prevention", type: "Quiz", progress: 60, icon: Sparkles, color: "text-emerald-500 bg-emerald-50" },
    { title: "Safe Run arcade", type: "Game", progress: 20, icon: Gamepad2, color: "text-orange-500 bg-orange-50" },
  ];

  return (
    <div className="relative space-y-8 pb-10">

      {/* Ambient animated gold particles across the whole dashboard */}
      <AwarenessGlow fixed dense />

      {/* Welcome Banner */}
      <div className="relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-primary via-accent to-gold p-6 sm:p-8 rounded-3xl text-white shadow-xl shadow-primary/20 animate-glow-orange">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
        <GuardianTree className="hidden sm:block absolute right-2 -bottom-6 h-[130%] w-32 opacity-40 pointer-events-none" />
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gold/30 blur-3xl animate-orb-pulse" />
        <div className="relative z-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('welcome')}, {user.name} 👋
          </h2>
          <p className="text-white/80 text-xs sm:text-sm mt-1.5 font-medium">
            {t('subtitle')}
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-2.5 bg-black/20 backdrop-blur px-4 py-2 rounded-2xl w-fit border border-white/10">
          <Sparkles className="w-5 h-5 text-gold-light animate-spin" style={{ animationDuration: '6s' }} />
          <div>
            <p className="text-[10px] text-white/60 font-bold uppercase tracking-wider">Session Status</p>
            <span className="text-xs font-bold">Secure Connection</span>
          </div>
        </div>
      </div>

      {/* Safety Score Overview Card */}
      <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Circular Progress Score */}
        <div className="relative overflow-hidden bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 rounded-3xl shadow-sm flex flex-col items-center text-center justify-center lg:col-span-1">
          <div className="absolute -bottom-14 -left-14 w-40 h-40 rounded-full bg-gold/10 blur-3xl animate-orb-pulse pointer-events-none" />
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-6">
            {t('safetyScore')}
          </h3>
          <div className="relative w-40 h-40 flex items-center justify-center">
            {/* SVG circle progress */}
            <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_10px_rgba(212,175,55,0.35)]" viewBox="0 0 36 36">
              <defs>
                <linearGradient id="scoreGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="55%" stopColor="#eab308" />
                  <stop offset="100%" stopColor="#d4af37" />
                </linearGradient>
              </defs>
              <path
                className="text-slate-100 dark:text-darkbg-border"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                stroke="url(#scoreGoldGradient)"
                className="transition-all duration-1000 ease-out"
                strokeDasharray={`${user.safetyScore}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-black text-slate-800 dark:text-white">
                {user.safetyScore}%
              </span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
                Status: Safe
              </span>
            </div>
          </div>
          <div className="mt-6 space-y-1">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
              {t('awarenessLevel')}: {user.level * 15}%
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Great progress! Keep learning to reach the next level.
            </p>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Action 1: Report */}
          <button
            onClick={() => handleQuickAction('report')}
            className="group text-left p-6 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-3xl shadow-sm hover:shadow-lg hover:shadow-primary/10 hover:border-gold/50 transition-all flex flex-col justify-between h-44 hover:scale-[1.01]"
          >
            <div className="p-3.5 bg-primary/10 rounded-2xl w-fit text-primary group-hover:scale-110 transition-transform">
              <FileEdit className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-slate-800 dark:text-white group-hover:text-primary transition-colors">
                {t('reportIncident')}
              </h4>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 leading-normal">
                {t('reportIncidentDesc')}
              </p>
            </div>
          </button>

          {/* Action 2: Emergency */}
          <button
            onClick={() => handleQuickAction('sos')}
            className="group text-left p-6 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-3xl shadow-sm hover:shadow-lg hover:shadow-danger/10 hover:border-danger/40 transition-all flex flex-col justify-between h-44 hover:scale-[1.01]"
          >
            <div className="p-3.5 bg-danger/10 rounded-2xl w-fit text-danger group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-slate-800 dark:text-white group-hover:text-danger transition-colors">
                {t('emergencyHelp')}
              </h4>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 leading-normal">
                {t('emergencyHelpDesc')}
              </p>
            </div>
          </button>

          {/* Action 3: Play */}
          <button
            onClick={() => handleQuickAction('play')}
            className="group text-left p-6 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-3xl shadow-sm hover:shadow-lg hover:shadow-gold/10 hover:border-gold/50 transition-all flex flex-col justify-between h-44 hover:scale-[1.01]"
          >
            <div className="p-3.5 bg-gold/10 rounded-2xl w-fit text-gold group-hover:scale-110 transition-transform">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-slate-800 dark:text-white group-hover:text-gold transition-colors">
                {t('playNow')}
              </h4>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 leading-normal">
                {t('playNowDesc')}
              </p>
            </div>
          </button>

          {/* Action 4: SafeAI */}
          <button
            onClick={() => handleQuickAction('ai')}
            className="group text-left p-6 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-3xl shadow-sm hover:shadow-lg hover:shadow-gold/10 hover:border-gold/50 transition-all flex flex-col justify-between h-44 hover:scale-[1.01]"
          >
            <div className="p-3.5 bg-gold/10 rounded-2xl w-fit text-gold group-hover:scale-110 transition-transform">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-slate-800 dark:text-white group-hover:text-gold transition-colors">
                {t('askSafeAI')}
              </h4>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 leading-normal">
                {t('askSafeAIDesc')}
              </p>
            </div>
          </button>

        </div>
      </div>

      {/* Daily Safety Section & Achievement Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Daily Featured Card */}
        <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 rounded-3xl shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[100px] -z-10" />
          
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                {t('dailySafetyTitle')}
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-800 dark:text-white leading-relaxed mb-6" onClick={() => speakText(t('dailySafetyTip'))}>
              "{t('dailySafetyTip')}"
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setActiveTab('learn');
                showToast("Loading Module", "Opening anti-ragging learning resources...");
              }}
              className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-xl text-xs font-bold shadow transition-colors"
            >
              Learn More
            </button>
            <button
              onClick={() => showToast("Share Success", "Daily safety card details copied to clipboard.")}
              className="p-2 border border-slate-200 dark:border-gold/15 hover:bg-slate-50 dark:hover:bg-[#241a0e] rounded-xl text-slate-500 dark:text-slate-400 transition-colors"
              title="Share tip"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Achievement Preview */}
        <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 rounded-3xl shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-extrabold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
              <Award className="w-4.5 h-4.5 text-amber-500" />
              <span>{t('achievements')}</span>
            </h3>
            
            <div className="space-y-4">
              {/* Points */}
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">{t('points')}</span>
                <span className="text-sm font-black text-slate-800 dark:text-white">{user.points} XP</span>
              </div>

              {/* Progress to next level */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-400">{t('currentLevel')} {user.level}</span>
                  <span className="text-primary font-bold">120 {t('pointsNeeded')}</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-[#1c140b] h-2 rounded-full overflow-hidden">
                  <div className="bg-primary h-full rounded-full" style={{ width: '80%' }} />
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setActiveTab('profile');
              setProfileActiveTab('rewards');
            }}
            className="w-full mt-6 bg-slate-50 hover:bg-slate-100 dark:bg-[#1c140b]/50 dark:hover:bg-[#241a0e] border border-slate-200/60 dark:border-gold/15 py-2.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 transition-all flex items-center justify-center gap-1.5"
          >
            <span>{t('viewAllRewards')}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Continue Learning progress indicators */}
      <div>
        <h3 className="text-base font-extrabold text-slate-800 dark:text-white mb-4">
          {t('continueLearning')}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {continueItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-4.5 rounded-2xl shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-white truncate max-w-[140px]">
                      {item.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-semibold">{item.type}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-slate-700 dark:text-slate-300">{item.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-[#1c140b] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full" style={{ width: `${item.progress}%` }} />
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (item.type === 'Game') {
                        setActiveTab('play');
                      } else if (item.type === 'Quiz') {
                        setActiveTab('lab');
                      } else {
                        setActiveTab('learn');
                      }
                      showToast("Resuming Activity", `Navigating back to ${item.title}`);
                    }}
                    className="w-full py-1.5 bg-slate-50 hover:bg-primary hover:text-white dark:bg-[#1c140b] dark:hover:bg-primary border border-slate-200/80 dark:border-gold/15 rounded-xl text-[10px] font-bold text-slate-600 dark:text-slate-300 transition-all"
                  >
                    Continue
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
