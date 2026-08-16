import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Home, 
  BookOpen, 
  Gamepad2, 
  FileEdit, 
  AlertOctagon 
} from 'lucide-react';

export default function BottomNav() {
  const { currentView, setCurrentView, activeTab, setActiveTab, t } = useApp();

  const navItems = [
    { id: 'home', label: t('navHome'), icon: Home },
    { id: 'learn', label: t('navLearn').split(' ')[0], icon: BookOpen }, // Shorter text for mobile spacing
    { id: 'play', label: t('navPlay'), icon: Gamepad2 },
    { id: 'report', label: t('navReport'), icon: FileEdit },
    { id: 'help', label: t('navHelp').split(' ')[2] || t('navHelp'), icon: AlertOctagon }, // "SOS" or "Help"
  ];

  const handleNav = (tabId) => {
    setCurrentView('student-dashboard');
    setActiveTab(tabId);
  };

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-darkbg-card/90 backdrop-blur-md border-t border-slate-200 dark:border-gold/15 py-2 px-6 flex justify-between items-center z-40 safe-bottom shadow-lg">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === 'student-dashboard' && activeTab === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => handleNav(item.id)}
            className="flex flex-col items-center justify-center flex-1 gap-1 focus:outline-none transition-colors"
          >
            <div className={`p-1.5 rounded-xl transition-all ${
              isActive 
                ? 'bg-gradient-to-br from-primary to-gold text-white scale-110 shadow-md shadow-primary/25' 
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-white'
            }`}>
              <Icon className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-medium tracking-tight transition-colors ${
              isActive 
                ? 'text-primary dark:text-white font-semibold' 
                : 'text-slate-500 dark:text-slate-400'
            }`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
