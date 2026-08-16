import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import SafeHeroGame from '../components/games/SafeHeroPatrol';
import { 
  Gamepad2, 
  ArrowLeft, 
  Star, 
  ShieldAlert, 
  Award,
  Sparkles,
  Zap,
  Shield,
  Layers,
  Sword,
  Target,
  Maximize,
  Minimize
} from 'lucide-react';

export default function Play() {
  const { addPoints, showToast, t } = useApp();
  const [activeGame, setActiveGame] = useState(null); // null, 'puzzle', 'runner', 'patrol'
  const [isFullscreen, setIsFullscreen] = useState(false);
  const gameContainerRef = useRef(null);

  const toggleFullscreen = () => {
    const element = gameContainerRef.current;
    if (!element) return;

    if (!isFullscreen) {
      if (element.requestFullscreen) {
        element.requestFullscreen();
      } else if (element.webkitRequestFullscreen) {
        element.webkitRequestFullscreen();
      } else if (element.msRequestFullscreen) {
        element.msRequestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      const isCurrentlyFull = !!(
        document.fullscreenElement || 
        document.webkitFullscreenElement || 
        document.mozFullScreenElement || 
        document.msFullscreenElement
      );
      setIsFullscreen(isCurrentlyFull);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  const gameList = [
    {
      id: 'puzzle',
      title: 'Safe Puzzle',
      subtitle: 'Pieces of Safety',
      icon: '🧩',
      difficulty: 'Easy',
      diffColor: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      difficultyText: 'EASY',
      description: 'Piece together each campus scene to unlock a short thought on staying safe, together. Relaxing drag-and-drop gameplay.',
      colorAccent: 'from-amber-500 to-gold',
      borderColor: 'group-hover:border-amber-500/50',
      actionIcon: Layers,
      pointsReward: '+20 Safety Points / Level'
    },
    {
      id: 'runner',
      title: 'SAFE HERO',
      subtitle: '3D Endless Runner',
      icon: '🏃',
      difficulty: 'Medium',
      diffColor: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      difficultyText: 'MEDIUM',
      description: 'Dodge peer pressure obstacles, collect support shields, and make safe choices in this fast-paced 3D canvas runner.',
      colorAccent: 'from-blue-500 to-cyan-400',
      borderColor: 'group-hover:border-blue-500/50',
      actionIcon: Zap,
      pointsReward: '+50 Safe Points / milestone'
    },
    {
      id: 'patrol',
      title: 'Safe Hero Patrol',
      subtitle: 'Campus Patrol Simulator',
      icon: '👮',
      difficulty: 'Hard',
      diffColor: 'bg-red-500/10 text-red-500 border-red-500/20',
      difficultyText: 'HARD',
      description: 'Explore campus zones in a top-down view. Identify risk/safe situations, make the right interventions, and protect the campus.',
      colorAccent: 'from-purple-500 to-pink-500',
      borderColor: 'group-hover:border-purple-500/50',
      actionIcon: Target,
      pointsReward: '+10 Safety Points / Decision'
    }
  ];

  return (
    <div className="w-full min-h-full flex flex-col relative text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <AnimatePresence mode="wait">
        {activeGame === null ? (
          <motion.div
            key="game-selection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8 max-w-6xl mx-auto w-full px-2"
          >
            {/* Header Section */}
            <div className="text-center space-y-3">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 100 }}
                className="bg-primary/10 text-primary p-4 rounded-3xl w-fit mx-auto animate-pulse-safe shadow-inner"
              >
                <Gamepad2 className="w-12 h-12 text-primary" />
              </motion.div>
              <h1 className="text-4.5xl font-black tracking-tight text-slate-900 dark:text-white font-sans">
                SafeZone Arcade
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-semibold tracking-wider uppercase">
                Play games, learn safety awareness, and earn points
              </p>
            </div>

            {/* Games Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {gameList.map((game, index) => {
                const ActionIcon = game.actionIcon;
                return (
                  <motion.div
                    key={game.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    whileHover={{ y: -8 }}
                    onClick={() => setActiveGame(game.id)}
                    className={`group relative bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 rounded-3.5xl shadow-md transition-all cursor-pointer ${game.borderColor}`}
                  >
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:from-primary/5 group-hover:to-gold/5 rounded-3.5xl transition-all duration-300 pointer-events-none" />

                    <div className="space-y-5 relative z-10 flex flex-col h-full justify-between">
                      <div className="space-y-4">
                        {/* Game Icon & Badge */}
                        <div className="flex justify-between items-center">
                          <div className={`text-4xl p-3 bg-gradient-to-br ${game.colorAccent} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300`}>
                            {game.icon}
                          </div>
                          <span className={`text-[10px] font-extrabold px-3 py-1.5 rounded-xl border ${game.diffColor}`}>
                            {game.difficultyText}
                          </span>
                        </div>

                        {/* Titles */}
                        <div>
                          <h3 className="text-xl font-black text-slate-800 dark:text-white group-hover:text-primary dark:group-hover:text-gold transition-colors duration-200">
                            {game.title}
                          </h3>
                          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                            {game.subtitle}
                          </p>
                        </div>

                        {/* Description */}
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                          {game.description}
                        </p>
                      </div>

                      {/* Reward & Play Button */}
                      <div className="pt-4 border-t border-slate-100 dark:border-gold/10 space-y-3">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          <span>{game.pointsReward}</span>
                        </div>
                        <button
                          className={`w-full py-3.5 rounded-2xl bg-gradient-to-r ${game.colorAccent} text-slate-950 dark:text-slate-950 font-black text-xs tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-98`}
                        >
                          <ActionIcon className="w-4 h-4 fill-slate-950/20" />
                          PLAY GAME
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="game-playing"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className={`w-full flex-1 flex flex-col max-w-7xl mx-auto ${isFullscreen ? 'fixed inset-0 z-50 bg-[#03060f]' : ''}`}
          >
            {/* Embedded Game Container */}
            <div 
              ref={gameContainerRef}
              className={`w-full bg-slate-950 flex flex-col shadow-2xl transition-all duration-200 ${
                isFullscreen 
                  ? 'h-screen w-screen rounded-none border-none' 
                  : 'h-[calc(100vh-140px)] rounded-3.5xl overflow-hidden border border-slate-200 dark:border-gold/15 relative'
              }`}
            >
              {/* Header Bar */}
              <div className="bg-white dark:bg-darkbg-card px-6 py-4 flex items-center justify-between border-b border-slate-200 dark:border-gold/15 select-none z-10">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveGame(null)}
                    className="text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">
                      {gameList.find(g => g.id === activeGame)?.title}
                    </h3>
                    <span className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">
                      {gameList.find(g => g.id === activeGame)?.subtitle}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleFullscreen}
                    title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                    className="text-xs font-black border border-slate-200 dark:border-gold/15 hover:bg-slate-50 dark:hover:bg-[#241a0e] px-4.5 py-2.5 rounded-xl transition-all flex items-center gap-1.5"
                  >
                    {isFullscreen ? (
                      <>
                        <Minimize className="w-4 h-4" />
                        <span>Exit Fullscreen</span>
                      </>
                    ) : (
                      <>
                        <Maximize className="w-4 h-4" />
                        <span>Fullscreen</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveGame(null)}
                    className="text-xs font-black border border-slate-200 dark:border-gold/15 hover:bg-slate-50 dark:hover:bg-[#241a0e] px-4.5 py-2.5 rounded-xl transition-all"
                  >
                    Exit Arcade
                  </button>
                </div>
              </div>

              {/* Game Viewport Area */}
              <div className="flex-1 w-full bg-[#03060f] relative overflow-hidden">
                {activeGame === 'patrol' ? (
                  <div className="absolute inset-0 overflow-y-auto">
                    <SafeHeroGame onBack={() => setActiveGame(null)} />
                  </div>
                ) : (
                  <iframe
                    src={activeGame === 'puzzle' ? '/games/puzzle/index.html' : '/games/runner/index.html'}
                    className="w-full h-full border-none"
                    title={activeGame === 'puzzle' ? 'Safe Puzzle' : 'SAFE HERO'}
                    allow="autoplay; fullscreen"
                  />
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
