import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldAlert, 
  Bot, 
  FileEdit, 
  PhoneCall, 
  AlertTriangle,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SafeButton() {
  const [isOpen, setIsOpen] = useState(false);
  const { setCurrentView, setActiveTab, setIsSafeAIOpen, speakText, triggerSos, t } = useApp();
  const menuRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAction = (type) => {
    setIsOpen(false);
    setCurrentView('student-dashboard');
    if (type === 'sos') {
      triggerSos();
    } else if (type === 'report') {
      setActiveTab('report');
    } else if (type === 'ai') {
      setIsSafeAIOpen(true);
    } else if (type === 'help') {
      setActiveTab('help');
    }
  };

  return (
    <div className="fixed bottom-20 lg:bottom-8 right-6 z-50 flex flex-col items-end" ref={menuRef}>
      
      {/* Radial action buttons */}
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col gap-3 mb-4 items-end">
            
            {/* Danger SOS */}
            <motion.button
              initial={{ opacity: 0, y: 15, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.8 }}
              onClick={() => handleAction('sos')}
              className="flex items-center gap-2.5 bg-danger text-white px-4 py-2.5 rounded-2xl shadow-lg hover:bg-red-600 transition-colors group font-bold text-xs"
            >
              <span>{t('emergencyTitle').split(' - ')[1]}</span>
              <AlertTriangle className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </motion.button>

            {/* Ask AI */}
            <motion.button
              initial={{ opacity: 0, y: 15, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.8 }}
              transition={{ delay: 0.05 }}
              onClick={() => handleAction('ai')}
              className="flex items-center gap-2.5 bg-secondary text-white px-4 py-2.5 rounded-2xl shadow-lg hover:bg-secondary-dark transition-colors group font-bold text-xs"
            >
              <span>{t('askSafeAI')}</span>
              <Bot className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </motion.button>

            {/* File Report */}
            <motion.button
              initial={{ opacity: 0, y: 15, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.8 }}
              transition={{ delay: 0.1 }}
              onClick={() => handleAction('report')}
              className="flex items-center gap-2.5 bg-primary text-white px-4 py-2.5 rounded-2xl shadow-lg hover:bg-primary-dark transition-colors group font-bold text-xs"
            >
              <span>{t('navReport')}</span>
              <FileEdit className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </motion.button>

            {/* Help Call */}
            <motion.button
              initial={{ opacity: 0, y: 15, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.8 }}
              transition={{ delay: 0.15 }}
              onClick={() => handleAction('help')}
              className="flex items-center gap-2.5 bg-amber-500 text-white px-4 py-2.5 rounded-2xl shadow-lg hover:bg-amber-600 transition-colors group font-bold text-xs"
            >
              <span>{t('navHelp')}</span>
              <PhoneCall className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </motion.button>

          </div>
        )}
      </AnimatePresence>

      {/* Main Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Safety Menu"
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl shadow-primary/30 transition-all duration-300 outline-none transform active:scale-95 ${
          isOpen 
            ? 'bg-slate-700 hover:bg-slate-800' 
            : 'bg-primary hover:bg-primary-dark animate-pulse-safe'
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <ShieldAlert className="w-6 h-6" />
        )}
      </button>
      
    </div>
  );
}
