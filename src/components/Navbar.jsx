import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  Bell, 
  Globe, 
  Menu, 
  LogOut, 
  Check, 
  Trash2,
  BookOpen,
  Gamepad2,
  Shield,
  SearchCode,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { 
    language, 
    setLanguage, 
    notifications, 
    markAllNotificationsRead, 
    clearNotifications,
    searchQuery,
    setSearchQuery,
    setCurrentView,
    setActiveTab,
    user,
    theme,
    toggleTheme,
    isSafeAIOpen,
    setIsSafeAIOpen,
    t
  } = useApp();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const notifRef = useRef(null);
  const langRef = useRef(null);
  const searchRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
      if (langRef.current && !langRef.current.contains(event.target)) {
        setIsLangOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Mock safety search suggestions
  const mockSuggestions = [
    { title: "What is ragging?", category: "Learn", tab: "learn" },
    { title: "Safe Run Game", category: "Play", tab: "play" },
    { title: "Anti-Drug Pledge", category: "Profile", tab: "profile" },
    { title: "Report incident anonymously", category: "Report", tab: "report" }
  ];

  const filteredSuggestions = mockSuggestions.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSuggestionClick = (tab) => {
    setCurrentView('student-dashboard');
    setActiveTab(tab);
    setSearchQuery('');
    setIsSearchFocused(false);
  };

  return (
    <header className="sticky top-0 bg-white/80 dark:bg-darkbg-card/85 backdrop-blur-md border-b border-slate-200 dark:border-gold/15 h-16 flex items-center justify-between px-6 z-30 transition-colors duration-200">
      
      {/* Left: Search input */}
      <div className="flex-1 max-w-md relative" ref={searchRef}>
        <div className="relative group">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 dark:bg-[#1c140b] border-none rounded-xl focus:bg-white dark:focus:bg-[#170f08] focus:ring-2 focus:ring-primary/20 text-slate-800 dark:text-white transition-all outline-none"
          />
        </div>

        {/* Search suggestions dropdown */}
        <AnimatePresence>
          {isSearchFocused && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute left-0 right-0 mt-2 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-2xl shadow-xl overflow-hidden z-50 p-2"
            >
              {searchQuery && filteredSuggestions.length === 0 ? (
                <div className="p-4 text-center text-sm text-slate-400 dark:text-slate-500">
                  No suggestions found for "{searchQuery}"
                </div>
              ) : (
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 px-3 py-1.5 tracking-wider">
                    {searchQuery ? "Search Results" : "Suggested Resources"}
                  </p>
                  {(searchQuery ? filteredSuggestions : mockSuggestions).map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(item.tab)}
                      className="w-full text-left flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-[#241a0e] transition-colors text-sm text-slate-700 dark:text-slate-300"
                    >
                      <div className="flex items-center gap-2.5">
                        <SearchCode className="w-4 h-4 text-slate-400" />
                        <span>{item.title}</span>
                      </div>
                      <span className="text-[10px] font-semibold bg-slate-100 dark:bg-[#1c140b] px-2 py-0.5 rounded text-slate-500">
                        {item.category}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 sm:gap-4">
        
        {/* SafeAI Assistant */}
        <button
          onClick={() => setIsSafeAIOpen(true)}
          aria-label="Open SafeAI Assistant"
          className="flex items-center gap-1.5 p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-[#241a0e] hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
          title="SafeAI Assistant"
        >
          <Sparkles className="w-5 h-5 text-primary dark:text-gold" />
          <span className="text-xs font-bold uppercase hidden md:inline">SafeAI</span>
        </button>

        {/* Dark Mode toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle Theme"
          className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-[#241a0e] hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          {theme === 'light' ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.243 17.657l.707.707M6.343 6.364l.707-.707m2.122 4.772a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
        </button>

        {/* Language selector */}
        <div className="relative" ref={langRef}>
          <button
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="flex items-center gap-2 p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-[#241a0e] hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <Globe className="w-5 h-5" />
            <span className="text-xs font-semibold uppercase hidden sm:inline">{language}</span>
          </button>
          <AnimatePresence>
            {isLangOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-32 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-xl shadow-lg overflow-hidden z-50 p-1"
              >
                <button
                  onClick={() => { setLanguage('en'); setIsLangOpen(false); }}
                  className="w-full text-left px-3 py-2 text-xs font-medium rounded-lg hover:bg-slate-100 dark:hover:bg-[#241a0e] flex items-center justify-between text-slate-700 dark:text-slate-200"
                >
                  <span>English</span>
                  {language === 'en' && <Check className="w-3.5 h-3.5 text-primary" />}
                </button>
                <button
                  onClick={() => { setLanguage('ta'); setIsLangOpen(false); }}
                  className="w-full text-left px-3 py-2 text-xs font-medium rounded-lg hover:bg-slate-100 dark:hover:bg-[#241a0e] flex items-center justify-between text-slate-700 dark:text-slate-200"
                >
                  <span>தமிழ்</span>
                  {language === 'ta' && <Check className="w-3.5 h-3.5 text-primary" />}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notification center */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-[#241a0e] hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-danger text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {isNotifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-80 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-2xl shadow-xl overflow-hidden z-50"
              >
                {/* Header */}
                <div className="px-4 py-3 bg-slate-50 dark:bg-darkbg-card border-b border-slate-100 dark:border-gold/15 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 dark:text-white">Notifications</span>
                  <div className="flex gap-2">
                    <button
                      onClick={markAllNotificationsRead}
                      title="Mark all read"
                      className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={clearNotifications}
                      title="Clear notifications"
                      className="p-1 text-slate-400 hover:text-danger transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Notifications list */}
                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-darkbg-border">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-4 transition-colors hover:bg-slate-50/50 dark:hover:bg-[#241a0e]/30 ${
                          !notif.read ? 'bg-primary/5 dark:bg-primary/5 font-semibold' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs text-slate-800 dark:text-white">{notif.title}</p>
                          <span className="text-[9px] text-slate-400 font-normal">{notif.time}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-normal leading-normal">
                          {notif.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Avatar Shortcut for Mobile Screen Header */}
        <button
          onClick={() => {
            setCurrentView('student-dashboard');
            setActiveTab('profile');
          }}
          className="lg:hidden w-8 h-8 rounded-full overflow-hidden border border-primary/20 ml-1"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-full h-full object-cover"
          />
        </button>

      </div>
    </header>
  );
}
