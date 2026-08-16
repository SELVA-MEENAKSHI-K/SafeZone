import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Home, 
  BookOpen, 
  Gamepad2, 
  BrainCircuit, 
  FileEdit, 
  AlertOctagon, 
  ShieldAlert,
  Settings
} from 'lucide-react';

export default function Sidebar() {
  const { currentView, setCurrentView, activeTab, setActiveTab, t, user } = useApp();

  const menuItems = [
    { id: 'home', label: t('navHome'), icon: Home },
    { id: 'learn', label: t('navLearn'), icon: BookOpen },
    { id: 'play', label: t('navPlay'), icon: Gamepad2 },
    { id: 'lab', label: t('navLab'), icon: BrainCircuit },
    { id: 'report', label: t('navReport'), icon: FileEdit },
    { id: 'help', label: t('navHelp'), icon: AlertOctagon },
  ];

  const handleNav = (tabId) => {
    setCurrentView('student-dashboard');
    setActiveTab(tabId);
  };

  return (
    <aside className="w-20 bg-white dark:bg-darkbg-card border-r border-slate-200 dark:border-gold/15 hidden lg:flex flex-col h-screen sticky top-0 transition-colors duration-200 z-30">
      {/* Brand Header / Crest Logo */}
      <div className="p-4 border-b border-slate-100 dark:border-gold/15 flex justify-center">
        <div className="bg-gradient-to-br from-primary/10 to-gold/10 p-2 rounded-xl text-gold border border-gold/15 shadow-inner flex items-center justify-center w-11 h-11 hover:rotate-6 transition-transform duration-200">
          <ShieldAlert className="w-5.5 h-5.5" />
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 py-6 space-y-4 overflow-y-auto flex flex-col items-center">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === 'student-dashboard' && activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              title={item.label}
              className={`flex flex-col items-center justify-center gap-1.5 py-3 px-1 rounded-2xl w-16 transition-all duration-150 relative group outline-none ${
                isActive
                  ? 'bg-gradient-to-b from-primary to-gold text-white shadow-md shadow-primary/20 scale-[1.03]'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-darkbg-border hover:text-slate-800 dark:hover:text-gold-light'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-105 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
              <span className="text-[10px] font-extrabold tracking-tight text-center leading-tight font-sans whitespace-pre-line">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Profile & Footer */}
      <div className="p-4 border-t border-slate-100 dark:border-gold/15 bg-slate-50/50 dark:bg-darkbg/20 flex flex-col items-center gap-3.5">
        {/* User Avatar Button */}
        <button
          onClick={() => {
            setCurrentView('student-dashboard');
            setActiveTab('profile');
          }}
          title={user.name}
          className={`w-11 h-11 rounded-full relative hover:scale-105 transition-transform duration-150 border-2 outline-none ${
            currentView === 'student-dashboard' && activeTab === 'profile'
              ? 'border-primary ring-2 ring-primary/40'
              : 'border-transparent'
          }`}
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-full h-full rounded-full object-cover"
          />
        </button>

        {/* Admin Quick View Link */}
        <button
          onClick={() => setCurrentView('admin-dashboard')}
          title="Switch to Admin"
          className="flex flex-col items-center justify-center gap-1.5 py-3 px-1 rounded-2xl w-16 transition-all duration-150 relative group outline-none text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-darkbg-border hover:text-slate-800 dark:hover:text-gold-light"
        >
          <Settings className="w-5 h-5 transition-transform duration-200 group-hover:scale-105 text-slate-400 dark:text-slate-500" />
          <span className="text-[10px] font-extrabold tracking-tight text-center leading-tight font-sans">
            Admin
          </span>
        </button>
      </div>
    </aside>
  );
}
