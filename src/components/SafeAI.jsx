import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Bot, Send, X, ArrowRight, ShieldCheck, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SafeAI() {
  const { 
    isSafeAIOpen, 
    setIsSafeAIOpen, 
    setCurrentView, 
    setActiveTab, 
    t 
  } = useApp();

  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hello! I am **SafeAI**, your digital campus safety assistant. How can I help you understand guidelines, report an issue, or find help today?",
      actions: []
    }
  ]);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  // Suggestions list
  const suggestions = [
    { text: t('safeAISuggest1'), category: "Anti-Ragging" },
    { text: t('safeAISuggest2'), category: "Reporting" },
    { text: t('safeAISuggest3'), category: "Peer Support" },
    { text: t('safeAISuggest4'), category: "Anti-Drug" }
  ];

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSafeAIOpen]);

  const handleSend = (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInputText('');

    // Generate AI response simulation based on query content
    setTimeout(() => {
      let responseText = "Thank you for asking. SafeZone 360 values your protection. Let me lookup the guidelines...";
      let actions = [];

      const query = text.toLowerCase();
      if (query.includes('ragging')) {
        responseText = "If you or someone you know is experiencing ragging:\n\n1. **Do not stay silent**. Speak up or seek shelter.\n2. **File a Secure Report** on SafeZone 360. You can choose **Anonymous Mode** so your name won't be shared.\n3. Call the National helpline or College Security immediately if in active danger.";
        actions = [
          { label: "Report Incident Confidential", type: "report" },
          { label: "View Emergency Helpline", type: "help" },
          { label: "Read Anti-Ragging Rights", type: "learn" }
        ];
      } else if (query.includes('report')) {
        responseText = "SafeZone 360 provides a private reporting system. You can file an **Anonymous Report** (where your identity is protected by default) or an **Identified Report** (for follow-up counseling).\n\nAfter filing, you will receive a SZ360 Complaint ID to track status updates.";
        actions = [
          { label: "Open Incident Form", type: "report" }
        ];
      } else if (query.includes('drug') || query.includes('pressure')) {
        responseText = "Resisting peer pressure to take drugs can be difficult, but you have the right to decline. Here is what you can do:\n\n* Say a firm 'No' and exit the premises.\n* Remember your pledge: The **Anti-Drug Pledge** earns you +100 points.\n* Consult a counselor or mentor anonymously for guidance.";
        actions = [
          { label: "Take Anti-Drug Pledge", type: "pledge" },
          { label: "Seek counseling help", type: "help" }
        ];
      } else {
        responseText = "I can guide you on anti-ragging policies, anti-drug awareness, reporting, and campus security contacts. What safety resource would you like me to load?";
        actions = [
          { label: "Open Help Directory", type: "help" }
        ];
      }

      setMessages(prev => [...prev, { sender: 'ai', text: responseText, actions }]);
    }, 800);
  };

  const executeAction = (actionType) => {
    setIsSafeAIOpen(false); // Close AI panel
    setCurrentView('student-dashboard');

    if (actionType === 'report') {
      setActiveTab('report');
    } else if (actionType === 'help') {
      setActiveTab('help');
    } else if (actionType === 'learn') {
      setActiveTab('learn');
    } else if (actionType === 'pledge') {
      setActiveTab('profile');
      // context completePledge can be taken there
    }
  };

  return (
    <AnimatePresence>
      {isSafeAIOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
          
          {/* Backdrop click close */}
          <div className="absolute inset-0" onClick={() => setIsSafeAIOpen(false)} />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-md bg-white dark:bg-darkbg-card border-l border-slate-200 dark:border-gold/15 h-full flex flex-col z-10 shadow-2xl transition-colors duration-200"
          >
            
            {/* Header */}
            <div className="p-4 border-b border-slate-100 dark:border-gold/15 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 text-secondary rounded-xl">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-white">
                    {t('safeAITitle')}
                  </h4>
                  <span className="text-[9px] uppercase tracking-wide text-slate-400 font-bold block">
                    AI Guidance Center
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsSafeAIOpen(false)}
                className="p-2 hover:bg-slate-50 dark:hover:bg-[#241a0e] text-slate-400 hover:text-slate-600 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body messages container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                >
                  <div className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-primary text-white rounded-tr-none'
                      : 'bg-slate-100 dark:bg-[#1c140b] text-slate-700 dark:text-slate-200 rounded-tl-none border border-slate-200/50 dark:border-gold/15'
                  }`}>
                    {/* Render basic bold formatting */}
                    {msg.text.split('\n').map((line, lIdx) => (
                      <p key={lIdx} className="mb-1">
                        {line.split('**').map((part, pIdx) => 
                          pIdx % 2 === 1 ? <strong key={pIdx} className="font-extrabold">{part}</strong> : part
                        )}
                      </p>
                    ))}
                  </div>

                  {/* Render inline action cards */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2.5 space-y-1.5 w-full">
                      {msg.actions.map((act, aIdx) => (
                        <button
                          key={aIdx}
                          onClick={() => executeAction(act.type)}
                          className="w-full py-2 px-3 border border-secondary text-secondary hover:bg-secondary/5 rounded-xl text-[10px] sm:text-xs font-bold text-left transition-all flex items-center justify-between group outline-none"
                        >
                          <span>{act.label}</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      ))}
                    </div>
                  )}

                </div>
              ))}
              <div ref={chatEndRef} />

            </div>

            {/* Suggestions list bubbles */}
            <div className="px-4 py-2 border-t border-slate-100 dark:border-gold/15 bg-slate-50/50 dark:bg-darkbg/10 flex gap-2 overflow-x-auto scrollbar-none">
              {suggestions.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(sug.text)}
                  className="px-3.5 py-2 bg-white dark:bg-[#1c140b] border border-slate-200 dark:border-gold/15 rounded-xl text-[10px] font-bold text-slate-600 dark:text-slate-300 hover:border-secondary transition-colors whitespace-nowrap outline-none"
                >
                  {sug.text}
                </button>
              ))}
            </div>

            {/* Input bar */}
            <div className="p-4 border-t border-slate-100 dark:border-gold/15 flex gap-2">
              <input
                type="text"
                placeholder="Ask about anti-ragging laws, drug guidelines..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-[#1c140b] border border-slate-200 dark:border-gold/15 rounded-xl text-xs sm:text-sm focus:bg-white focus:dark:bg-[#241c16] focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all"
              />
              <button
                onClick={() => handleSend()}
                className="bg-primary hover:bg-primary-dark text-white p-2.5 rounded-xl transition-all shadow"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Disclaimer */}
            <div className="p-3 border-t border-slate-100 dark:border-gold/15 bg-slate-50 dark:bg-darkbg/30 text-[9px] text-slate-400 dark:text-slate-500 leading-normal flex items-start gap-2">
              <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
              <span>{t('safeAIDisclaimer')}</span>
            </div>

          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
