import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import SafeButton from './components/SafeButton';
import SafeAI from './components/SafeAI';
import { Sparkles, Shield, X } from 'lucide-react';

// Import Views
import Landing from './views/Landing';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import LearnWatch from './views/LearnWatch';
import Play from './views/Play';
import SafetyLab from './views/SafetyLab';
import Report from './views/Report';
import HelpSOS from './views/HelpSOS';
import Profile from './views/Profile';
import AdminDashboard from './views/AdminDashboard';

import { AnimatePresence, motion } from 'framer-motion';

function AppContent() {
  const { currentView, activeTab, toast, isSafeAIOpen, setIsSafeAIOpen, t } = useApp();
  const [isWidgetVisible, setIsWidgetVisible] = useState(() => {
    return localStorage.getItem('sz_safeai_widget_visible') !== 'false';
  });

  useEffect(() => {
    if (isSafeAIOpen) {
      setIsWidgetVisible(true);
      localStorage.setItem('sz_safeai_widget_visible', 'true');
    }
  }, [isSafeAIOpen]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkbg text-slate-900 dark:text-slate-50 font-sans overflow-x-hidden relative">
      
      <AnimatePresence mode="wait">
        
        {/* LANDING PAGE ROUTE */}
        {currentView === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Landing />
          </motion.div>
        )}

        {/* LOGIN / SIGNUP ROUTE */}
        {(currentView === 'login' || currentView === 'signup') && (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <Login />
          </motion.div>
        )}

        {/* ADMIN ROUTE */}
        {currentView === 'admin-dashboard' && (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <AdminDashboard />
          </motion.div>
        )}

        {/* STUDENT DASHBOARD / SUBVIEWS LAYOUT */}
        {currentView !== 'landing' && currentView !== 'login' && currentView !== 'signup' && currentView !== 'admin-dashboard' && (
          <motion.div
            key="dashboard-layout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="h-screen flex bg-slate-50 dark:bg-darkbg transition-colors duration-200 overflow-hidden"
          >
            {/* Desktop Sidebar Layout */}
            <Sidebar />

            {/* Main Workspace */}
            <div className="flex-1 flex flex-col min-w-0 h-screen pb-24 lg:pb-0 overflow-hidden">
              
              {/* Navbar */}
              <Navbar />

              {/* Dynamic Content View Area */}
              <main className="flex-1 overflow-y-auto px-6 py-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {activeTab === 'home' && <Dashboard />}
                    {activeTab === 'learn' && <LearnWatch />}
                    {activeTab === 'play' && <Play />}
                    {activeTab === 'lab' && <SafetyLab />}
                    {activeTab === 'report' && <Report />}
                    {activeTab === 'help' && <HelpSOS />}
                    {activeTab === 'profile' && <Profile />}
                  </motion.div>
                </AnimatePresence>
              </main>

              {/* Mobile Bottom Navigation */}
              <BottomNav />

            </div>

            {/* Floating Action SOS Button (Always Visible in Student Mode) */}
            <SafeButton />

            {/* Floating SafeAI Widget (Every Page, Closable) */}
            {isWidgetVisible && (
              <div className="fixed bottom-36 right-5 lg:bottom-26 z-40 flex flex-col items-center">
                {/* Close Widget Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsWidgetVisible(false);
                    localStorage.setItem('sz_safeai_widget_visible', 'false');
                  }}
                  className="absolute -top-1 -right-1 bg-slate-900/85 dark:bg-[#120a05]/95 border border-slate-700/50 hover:bg-danger text-slate-400 hover:text-white rounded-full p-0.5 z-20 transition-all outline-none"
                  title="Hide SafeAI Widget"
                >
                  <X className="w-3 h-3" />
                </button>
                
                {/* Logo Button */}
                <div className="relative w-16 h-16 flex items-center justify-center cursor-pointer select-none">
                  {/* Outer Orbital Ring 1 */}
                  <div className="absolute inset-0 rounded-full border border-primary/25 animate-spin-slow pointer-events-none" />
                  
                  {/* Outer Orbital Ring 2 (Rotated) */}
                  <div className="absolute inset-1 rounded-full border border-dashed border-gold/15 rotate-45 pointer-events-none" />
                  
                  {/* Orbital Particles */}
                  <div className="absolute top-1.5 left-3.5 w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <div className="absolute bottom-2.5 right-4 w-1.5 h-1.5 rounded-full bg-gold animate-ping" />

                  {/* Main Button */}
                  <button
                    onClick={() => setIsSafeAIOpen(true)}
                    className="w-13 h-13 rounded-full bg-slate-950 dark:bg-[#0c0906] border-2 border-primary hover:border-gold flex items-center justify-center shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-200 active:scale-95 group relative z-10"
                  >
                    <div className="relative flex items-center justify-center text-primary group-hover:text-gold transition-colors">
                      <Shield className="w-6 h-6 fill-primary/5" strokeWidth={1.5} />
                      <Sparkles className="w-2.5 h-2.5 absolute text-primary dark:text-gold fill-primary/10" />
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Sliding SafeAI Chat Assistant Drawer */}
            <SafeAI />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Animated Toast Center */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-6 z-[100] max-w-sm w-full bg-slate-900/95 dark:bg-[#100b06]/95 text-white border border-slate-800 p-4 rounded-2xl shadow-xl flex items-start gap-3 backdrop-blur-md"
          >
            <div className={`p-2 rounded-xl text-white ${
              toast.type === 'error' ? 'bg-danger' : 'bg-success'
            }`}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {toast.type === 'error' ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                )}
              </svg>
            </div>
            <div>
              <p className="text-xs font-black">{toast.title}</p>
              <p className="text-[11px] text-slate-350 leading-normal mt-0.5">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
