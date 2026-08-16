import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Award, 
  BookOpen, 
  FileCheck, 
  Scale, 
  Settings, 
  Lock, 
  Eye, 
  Check, 
  Download, 
  Share2, 
  FileText,
  Accessibility,
  Languages,
  CheckCircle,
  HelpCircle,
  Volume2,
  Bookmark,
  Edit2,
  X
} from 'lucide-react';

export default function Profile() {
  const { 
    user, 
    setUser,
    badges, 
    unlockBadge,
    certificates, 
    reports, 
    completePledge, 
    language, 
    setLanguage,
    accessibility, 
    toggleAccessibilityField, 
    updateTextSize,
    setCurrentView,
    showToast,
    profileActiveTab,
    setProfileActiveTab,
    t 
  } = useApp();

  // Edit profile modal states
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editCollege, setEditCollege] = useState(user.college);
  const [editDepartment, setEditDepartment] = useState(user.department);
  const [editYear, setEditYear] = useState(user.year);
  const [editAvatar, setEditAvatar] = useState(user.avatar);

  const avatars = [
    { url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80", label: "Avatar 1" },
    { url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80", label: "Avatar 2" },
    { url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", label: "Avatar 3" },
    { url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80", label: "Avatar 4" }
  ];

  const handleSaveProfile = () => {
    setUser({
      ...user,
      name: editName,
      college: editCollege,
      department: editDepartment,
      year: editYear,
      avatar: editAvatar
    });
    setIsEditOpen(false);
    showToast("Profile Updated 👤", "Your student details were saved successfully!");
  };

  const pointsHistory = [
    { label: "Completed Anti-Ragging Lesson", points: "+50", date: "2026-08-10" },
    { label: "Finished Safety Lab Quiz", points: "+75", date: "2026-08-10" },
    { label: "Completed Pieces of Safety Puzzle", points: "+50", date: "2026-08-09" },
    { label: "Took National 2026 Anti-Drug Pledge", points: "+100", date: "2026-08-09" }
  ];

  return (
    <div className="space-y-8 pb-12">
      
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-24 h-24 rounded-full object-cover ring-4 ring-primary/20"
        />
        <div className="flex-1 text-center md:text-left space-y-1.5">
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
              {user.name}
            </h2>
            <span className="bg-primary/10 text-primary px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit mx-auto md:mx-0">
              Student Profile
            </span>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold">
            Student ID: {user.id} | Department: {user.department}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
            🏫 {user.college} • {user.year}
          </p>
        </div>

        {/* Edit Button */}
        <button
          onClick={() => {
            setEditName(user.name);
            setEditCollege(user.college);
            setEditDepartment(user.department);
            setEditYear(user.year);
            setEditAvatar(user.avatar);
            setIsEditOpen(true);
          }}
          className="absolute top-4 right-4 bg-slate-50 dark:bg-[#1c140b] hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-350 p-2 rounded-xl border border-slate-200 dark:border-gold/15 flex items-center gap-1.5 text-xs font-bold transition-all shadow-sm active:scale-95 z-10"
        >
          <Edit2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Edit Details</span>
        </button>
      </div>

      {/* Tabs Menu */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 border-b border-slate-200 dark:border-gold/15 scrollbar-none text-xs sm:text-sm font-bold">
        {[
          { id: 'progress', label: t('myProgress'), icon: BookOpen },
          { id: 'rewards', label: t('rewardsTitle'), icon: Award },
          { id: 'certificates', label: 'Certificates', icon: FileCheck },
          { id: 'pledge', label: 'Anti-Drug Pledge', icon: Bookmark },
          { id: 'reports', label: 'My Reports', icon: FileText },
          { id: 'accessibility', label: 'Accessibility', icon: Accessibility },
          { id: 'settings', label: 'Settings', icon: Settings }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setProfileActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
                profileActiveTab === tab.id
                  ? 'bg-primary text-white shadow-md shadow-primary/20 scale-[1.01]'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#241a0e]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUB TABS RENDER */}
      {profileActiveTab === 'progress' && <ProgressTab user={user} t={t} />}
      {profileActiveTab === 'rewards' && <RewardsTab user={user} badges={badges} pointsHistory={pointsHistory} t={t} />}
      {profileActiveTab === 'certificates' && <CertificatesTab certificates={certificates} showToast={showToast} />}
      {profileActiveTab === 'pledge' && <PledgeTab user={user} completePledge={completePledge} t={t} />}
      {profileActiveTab === 'reports' && <ReportsTab reports={reports} />}
      {profileActiveTab === 'accessibility' && (
        <AccessibilityTab 
          accessibility={accessibility} 
          toggleAccessibilityField={toggleAccessibilityField} 
          updateTextSize={updateTextSize}
          language={language}
          setLanguage={setLanguage}
          t={t}
        />
      )}
      {profileActiveTab === 'settings' && <SettingsTab setCurrentView={setCurrentView} showToast={showToast} />}

      {/* EDIT PROFILE MODAL */}
      {isEditOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-scale-up">
          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 sm:p-8 rounded-3xl max-w-md w-full space-y-5 shadow-2xl relative text-slate-800 dark:text-white">
            <button 
              onClick={() => setIsEditOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-lg font-black text-slate-805 dark:text-white">Edit Student Details</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Update your academic identity</p>
            </div>

            {/* Inputs */}
            <div className="space-y-3.5 text-xs font-bold text-slate-550 dark:text-slate-400">
              <div>
                <label className="block mb-1.5 uppercase tracking-wider text-[9px] text-slate-400">Full Name</label>
                <input 
                  type="text" 
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full p-3 border border-slate-200 dark:border-gold/15 bg-slate-50 dark:bg-[#100b06] text-slate-800 dark:text-white rounded-xl outline-none focus:border-primary font-medium"
                />
              </div>

              <div>
                <label className="block mb-1.5 uppercase tracking-wider text-[9px] text-slate-400">College / University</label>
                <input 
                  type="text" 
                  value={editCollege}
                  onChange={(e) => setEditCollege(e.target.value)}
                  className="w-full p-3 border border-slate-200 dark:border-gold/15 bg-slate-50 dark:bg-[#100b06] text-slate-800 dark:text-white rounded-xl outline-none focus:border-primary font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 uppercase tracking-wider text-[9px] text-slate-400">Department</label>
                  <input 
                    type="text" 
                    value={editDepartment}
                    onChange={(e) => setEditDepartment(e.target.value)}
                    className="w-full p-3 border border-slate-200 dark:border-gold/15 bg-slate-50 dark:bg-[#100b06] text-slate-800 dark:text-white rounded-xl outline-none focus:border-primary font-medium"
                  />
                </div>
                <div>
                  <label className="block mb-1.5 uppercase tracking-wider text-[9px] text-slate-400">Year</label>
                  <select 
                    value={editYear}
                    onChange={(e) => setEditYear(e.target.value)}
                    className="w-full p-3 border border-slate-200 dark:border-gold/15 bg-slate-50 dark:bg-[#100b06] text-slate-850 dark:text-white rounded-xl outline-none focus:border-primary font-medium"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Post Graduate">Post Graduate</option>
                  </select>
                </div>
              </div>

              {/* Predefined Avatars switcher */}
              <div>
                <label className="block mb-2 uppercase tracking-wider text-[9px] text-slate-400">Choose Campus Avatar</label>
                <div className="grid grid-cols-4 gap-3">
                  {avatars.map((av, idx) => (
                    <button
                      key={idx}
                      onClick={() => setEditAvatar(av.url)}
                      className={`relative rounded-full overflow-hidden border-2 w-12 h-12 transition-transform hover:scale-105 active:scale-95 ${
                        editAvatar === av.url ? 'border-primary ring-2 ring-primary/20 scale-105' : 'border-transparent'
                      }`}
                    >
                      <img src={av.url} alt={av.label} className="w-full h-full object-cover" />
                      {editAvatar === av.url && (
                        <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white font-extrabold" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-3">
              <button
                onClick={() => setIsEditOpen(false)}
                className="w-1/2 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-[#1c140b] dark:hover:bg-slate-700 text-slate-650 dark:text-slate-350 rounded-xl text-xs font-bold transition-all outline-none"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                disabled={!editName || !editCollege || !editDepartment}
                className="w-1/2 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed outline-none"
              >
                Save Changes
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

// ----------------------------------------------------
// 1. MY PROGRESS SUB-TAB
// ----------------------------------------------------
function ProgressTab({ user, t }) {
  const stats = [
    { label: "Safety Score", val: `${user.safetyScore}%`, progress: user.safetyScore, color: "text-primary bg-primary/10" },
    { label: "Lessons Completed", val: `${user.lessonsCompleted} / 14`, progress: (user.lessonsCompleted / 14) * 100, color: "text-emerald-500 bg-emerald-500/10" },
    { label: "Games Played", val: `${user.gamesCompleted} Runs`, progress: 80, color: "text-orange-500 bg-orange-500/10" },
    { label: "Quiz Accuracy", val: "85%", progress: 85, color: "text-amber-500 bg-amber-500/10" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 rounded-3xl shadow-sm flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <h4 className="text-2xl font-black text-slate-800 dark:text-white mt-1">{stat.val}</h4>
            </div>
            <div className={`p-2.5 rounded-xl ${stat.color}`}>
              <BookOpen className="w-5.5 h-5.5" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="w-full bg-slate-100 dark:bg-[#1c140b] h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full" style={{ width: `${stat.progress}%` }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ----------------------------------------------------
// 2. REWARDS & BADGES SUB-TAB
// ----------------------------------------------------
function RewardsTab({ user, badges, pointsHistory, t }) {
  const [selectedRewardTab, setSelectedRewardTab] = useState('All'); // All, Badges, Points

  const filteredHistory = pointsHistory.filter(item => {
    if (selectedRewardTab === 'All') return true;
    if (selectedRewardTab === 'Points') return true; // mock points history represents all
    return false;
  });

  return (
    <div className="space-y-8">
      
      {/* Level Summary Hero */}
      <div className="bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/20 p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <span className="text-[10px] bg-amber-500 text-white font-bold px-3 py-0.5 rounded-full uppercase tracking-wider">
            Premium Rewards Dashboard
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white mt-2">
            {user.points} {t('points')}
          </h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Level {user.level} — {t('levelAdvocate')}
          </p>
        </div>

        {/* Next level progress bar */}
        <div className="w-full sm:w-64 space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-400">Level {user.level}</span>
            <span className="text-amber-500">250 points to level {user.level + 1}</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-[#1c140b] h-2.5 rounded-full overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full" style={{ width: '80%' }} />
          </div>
        </div>
      </div>

      {/* Rewards tab filter */}
      <div className="flex gap-2">
        {['All', 'Badges', 'Points'].map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedRewardTab(tab)}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedRewardTab === tab
                ? 'bg-amber-500 text-white shadow shadow-amber-500/20'
                : 'bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Render Badges list */}
      {(selectedRewardTab === 'All' || selectedRewardTab === 'Badges') && (
        <div className="space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Unlocked & Locked Badges
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`bg-white dark:bg-darkbg-card border p-5 rounded-2xl shadow-sm flex flex-col justify-between h-44 relative overflow-hidden transition-all ${
                  badge.unlocked
                    ? 'border-amber-500/30'
                    : 'border-slate-200 dark:border-gold/15 opacity-70'
                }`}
              >
                {!badge.unlocked && (
                  <div className="absolute top-3 right-3 text-slate-400 flex items-center gap-1 text-[9px] font-bold bg-slate-100 dark:bg-[#1c140b] px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                    <Lock className="w-3 h-3" />
                    <span>Locked</span>
                  </div>
                )}
                <div>
                  <h5 className="text-sm font-extrabold text-slate-800 dark:text-white">
                    {badge.title}
                  </h5>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {badge.desc}
                  </p>
                </div>

                {badge.unlocked ? (
                  <div className="text-[9px] font-bold text-success flex items-center gap-1 mt-4">
                    <Check className="w-3.5 h-3.5" />
                    <span>Badge Earned (+{badge.points} XP)</span>
                  </div>
                ) : (
                  <div className="space-y-2 mt-4">
                    <div className="flex justify-between text-[9px] font-semibold text-slate-400">
                      <span>Requirement progress</span>
                      <span>{badge.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-850 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: `${badge.progress}%` }} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Render logs list */}
      {(selectedRewardTab === 'All' || selectedRewardTab === 'Points') && (
        <div className="space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Points Log History
          </h4>
          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-darkbg-border">
            {filteredHistory.map((item, idx) => (
              <div key={idx} className="p-4 flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold text-slate-800 dark:text-white">{item.label}</p>
                  <span className="text-[10px] text-slate-400 font-semibold">{item.date}</span>
                </div>
                <span className="font-black text-success text-sm">{item.points} XP</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

// ----------------------------------------------------
// 3. CERTIFICATES SUB-TAB
// ----------------------------------------------------
function CertificatesTab({ certificates, showToast }) {
  const triggerDownload = (title) => {
    showToast("Downloading PDF", `Saving Certificate: "${title}" to local files...`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {certificates.map((cert) => (
        <div key={cert.id} className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 rounded-3xl shadow-sm flex flex-col justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-[100px] -z-10" />
          
          <div className="space-y-3">
            <span className="text-[9px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded uppercase tracking-wider block w-fit">
              Verified Compliance Credentials
            </span>
            <h4 className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-white leading-snug">
              {cert.title}
            </h4>
            <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
              Issued Date: {cert.date} | Score Tally: {cert.score}
            </p>
            <span className="text-[9px] text-slate-500 font-bold block">
              UID: {cert.code}
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-gold/15">
            <button
              onClick={() => showToast("Certificate Preview", `UID: ${cert.code} authenticated. safezone360.org/credentials`)}
              className="flex-1 py-2 bg-primary/5 hover:bg-primary hover:text-white rounded-xl text-xs font-bold text-primary transition-all flex items-center justify-center gap-1.5"
            >
              <Eye className="w-4 h-4" />
              <span>Verify</span>
            </button>
            <button
              onClick={() => triggerDownload(cert.title)}
              className="p-2 border border-slate-200 dark:border-gold/15 hover:bg-slate-50 dark:hover:bg-[#241a0e] text-slate-500 rounded-xl transition-all"
              title="Download PDF"
            >
              <Download className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={() => showToast("Share Link Created", "Credential verified link copied to clipboard.")}
              className="p-2 border border-slate-200 dark:border-gold/15 hover:bg-slate-50 dark:hover:bg-[#241a0e] text-slate-500 rounded-xl transition-all"
              title="Share Certificate"
            >
              <Share2 className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ----------------------------------------------------
// 4. ANTI-DRUG PLEDGE SUB-TAB
// ----------------------------------------------------
function PledgeTab({ user, completePledge, t }) {
  return (
    <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 sm:p-8 rounded-3xl shadow-sm max-w-xl mx-auto space-y-6">
      
      {/* Pledge header */}
      <div className="flex items-center gap-3 border-b border-slate-100 dark:border-gold/15 pb-4">
        <Scale className="w-6 h-6 text-primary" />
        <div>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-800 dark:text-white">
            {t('antiRaggingPledge')}
          </h3>
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">
            National Campus Drug-Free Campaign
          </span>
        </div>
      </div>

      {/* Pledge Body */}
      <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold italic bg-slate-50 dark:bg-[#100b06]/60 p-6 rounded-2xl border border-slate-100 dark:border-gold/15">
        "I hereby pledge that I will completely abstain from the use, possession, or distribution of any narcotic drug or psychotropic substances. I will actively promote a drug-free, supportive campus environment and assist my peers by guiding them towards safe counseling avenues when in pressure."
      </div>

      {/* Pledge Action CTA */}
      {!user.pledgeCompleted ? (
        <button
          onClick={completePledge}
          className="w-full bg-primary hover:bg-primary-dark text-white font-extrabold py-3.5 rounded-2xl text-xs sm:text-sm shadow-lg shadow-primary/20 hover:scale-[1.01] active:scale-95 transition-all"
        >
          {t('takePledge')}
        </button>
      ) : (
        <div className="bg-success/5 border border-success/20 p-4.5 rounded-2xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-success/10 text-success rounded-full">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-success">{t('pledgeTaken')}</p>
              <span className="text-[10px] text-slate-400 font-medium">Completed on {user.pledgeDate}</span>
            </div>
          </div>
          <span className="text-[9px] bg-success/10 text-success font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
            +100 XP Earned
          </span>
        </div>
      )}

    </div>
  );
}

// ----------------------------------------------------
// 5. MY REPORTS HISTORY SUB-TAB
// ----------------------------------------------------
function ReportsTab({ reports }) {
  return (
    <div className="space-y-4">
      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block mb-2">
        My Security Reports History
      </h3>

      <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-darkbg-border">
        {reports.map((rep) => {
          let badge = 'bg-slate-100 text-slate-500';
          if (rep.status === 'Resolved') badge = 'bg-success/10 text-success';
          if (rep.status === 'Under Review') badge = 'bg-orange-500/10 text-orange-500';
          if (rep.status === 'Action Taken') badge = 'bg-warning/10 text-warning';

          return (
            <div key={rep.complaintId} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-black text-slate-800 dark:text-white tracking-wider">
                    {rep.complaintId}
                  </span>
                  <span className="text-[9px] text-slate-400 font-semibold">
                    {rep.anonymous ? "🔒 Anonymous" : "👤 Identified"}
                  </span>
                </div>
                <p className="text-slate-500 dark:text-slate-400">
                  {rep.category} • Date filed: {rep.date}
                </p>
                <p className="text-[10px] text-slate-400 italic">
                  "{rep.description.substring(0, 80)}..."
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${badge}`}>
                  {rep.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 6. ACCESSIBILITY & LANGUAGES SUB-TAB
// ----------------------------------------------------
function AccessibilityTab({ accessibility, toggleAccessibilityField, updateTextSize, language, setLanguage, t }) {
  return (
    <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 sm:p-8 rounded-3xl shadow-sm max-w-xl mx-auto space-y-6">
      
      {/* Lang switch */}
      <div className="pb-6 border-b border-slate-100 dark:border-gold/15 space-y-3">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Languages className="w-4.5 h-4.5" />
          <span>{t('language')}</span>
        </h4>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setLanguage('en')}
            className={`py-3.5 rounded-2xl text-xs font-bold border transition-colors outline-none ${
              language === 'en'
                ? 'border-primary bg-primary/5 text-primary font-bold shadow-sm'
                : 'border-slate-200 dark:border-slate-850 text-slate-500 hover:bg-slate-50'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('ta')}
            className={`py-3.5 rounded-2xl text-xs font-bold border transition-colors outline-none ${
              language === 'ta'
                ? 'border-primary bg-primary/5 text-primary font-bold shadow-sm'
                : 'border-slate-200 dark:border-slate-850 text-slate-500 hover:bg-slate-50'
            }`}
          >
            தமிழ் (Tamil)
          </button>
        </div>
      </div>

      {/* Speech features */}
      <div className="pb-6 border-b border-slate-100 dark:border-gold/15 space-y-4">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Accessibility className="w-4.5 h-4.5" />
          <span>{t('accessibility')} Options</span>
        </h4>
        
        {/* Swtiches */}
        <div className="space-y-4">
          
          {/* Read Aloud */}
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-white">📖 {t('readAloud')}</p>
              <span className="text-[10px] text-slate-400 leading-normal block">
                Speak safety tips and options automatically when selected.
              </span>
            </div>
            <button
              onClick={() => toggleAccessibilityField('readAloud')}
              className={`w-12 h-6.5 rounded-full p-1 transition-colors outline-none ${
                accessibility.readAloud ? 'bg-primary' : 'bg-slate-200 dark:bg-[#1c140b]'
              }`}
            >
              <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform transition-transform ${
                accessibility.readAloud ? 'translate-x-5.5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* High Contrast */}
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-white">👁️ {t('highContrast')}</p>
              <span className="text-[10px] text-slate-400 leading-normal block">
                Increase background contrast borders to meet WCAG visual rules.
              </span>
            </div>
            <button
              onClick={() => toggleAccessibilityField('highContrast')}
              className={`w-12 h-6.5 rounded-full p-1 transition-colors outline-none ${
                accessibility.highContrast ? 'bg-primary' : 'bg-slate-200 dark:bg-[#1c140b]'
              }`}
            >
              <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform transition-transform ${
                accessibility.highContrast ? 'translate-x-5.5' : 'translate-x-0'
              }`} />
            </button>
          </div>

        </div>
      </div>

      {/* Font sizing */}
      <div className="space-y-3">
        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
          🔠 {t('textSize')} Scale
        </label>
        <div className="grid grid-cols-3 gap-3">
          {['normal', 'large', 'huge'].map((size) => (
            <button
              key={size}
              onClick={() => updateTextSize(size)}
              className={`py-2 rounded-xl text-xs font-bold border capitalize transition-colors outline-none ${
                accessibility.textSize === size
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-slate-200 dark:border-slate-850 text-slate-500 hover:bg-slate-50'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}

// ----------------------------------------------------
// 7. SETTINGS SUB-TAB
// ----------------------------------------------------
function SettingsTab({ setCurrentView, showToast }) {
  const options = [
    { title: "Account & Profile", desc: "Manage academic details, email sync, and student status." },
    { title: "Push Notifications", desc: "Toggle daily safety reminders and report progress toast." },
    { title: "Sound & Haptic Feedback", desc: "Simulate sound triggers during quiz checks and runner." },
    { title: "Privacy & Encryption Settings", desc: "Ensure report logging encryption tokens are generated." }
  ];

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="grid grid-cols-1 gap-4">
        {options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => showToast("Settings Dialog", `Opening details for: "${opt.title}"`)}
            className="w-full text-left p-4.5 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-2xl shadow-sm hover:border-primary/20 transition-all flex flex-col justify-between"
          >
            <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-white">
              {opt.title}
            </h4>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 leading-normal">
              {opt.desc}
            </p>
          </button>
        ))}
      </div>

      <button
        onClick={() => {
          showToast("Signing Out", "Ending session safely...");
          setTimeout(() => {
            setCurrentView('landing');
          }, 800);
        }}
        className="w-full bg-danger hover:bg-red-600 text-white font-extrabold py-3.5 rounded-2xl text-xs transition-colors flex items-center justify-center gap-1.5"
      >
        Sign Out
      </button>
    </div>
  );
}
