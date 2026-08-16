import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

// Detailed translations for English and Tamil localization
const translations = {
  en: {
    appName: "SafeZone 360",
    navHome: "Home",
    navLearn: "Learn &\nWatch",
    navPlay: "Play",
    navLab: "Safety Lab",
    navReport: "Report",
    navHelp: "Help & SOS",
    navProfile: "Profile",
    navAdmin: "Admin Panel",
    welcome: "Good Morning",
    subtitle: "Stay aware. Stay informed. Stay safe.",
    safetyScore: "Your Safety Score",
    awarenessLevel: "Awareness Level",
    currentLevel: "Current Level",
    learningProgress: "Learning Progress",
    levelAdvocate: "Safety Advocate",
    pointsNeeded: "points to reach next level",
    achievements: "Your Achievements",
    points: "Safety Points",
    badges: "Badges",
    rewardsTitle: "My Rewards",
    viewAllRewards: "View All Rewards",
    dailySafetyTitle: "Daily Safety",
    dailySafetyTip: "Never stay silent when someone is being harmed. Speaking up can protect you and others.",
    continueLearning: "Continue Learning",
    resumeTopic: "Resume Topic",
    continueVideo: "Continue Video",
    continueQuiz: "Continue Quiz",
    continueGame: "Continue Game",
    quickActions: "Quick Actions",
    reportIncident: "Report an Incident",
    emergencyHelp: "Emergency Help",
    playNow: "Play Now",
    askSafeAI: "Ask SafeAI",
    reportIncidentDesc: "Report a safety concern securely.",
    emergencyHelpDesc: "Get immediate assistance.",
    playNowDesc: "Learn safety through games.",
    askSafeAIDesc: "Get AI-powered safety guidance.",
    antiRaggingPledge: "2026 Anti-Drug Pledge",
    takePledge: "Take the Pledge",
    pledgeTaken: "Pledge Completed",
    myReports: "My Reports",
    myCertificates: "My Certificates",
    viewCertificate: "View Certificate",
    download: "Download",
    share: "Share",
    language: "Language",
    accessibility: "Accessibility Settings",
    textToSpeech: "Text-to-Speech",
    readAloud: "Read Aloud",
    textSize: "Text Size",
    highContrast: "High Contrast",
    reducedMotion: "Reduced Motion",
    generalSettings: "Settings",
    logout: "Log Out",
    emergencyTitle: "SOS - I'M IN DANGER",
    emergencySubtitle: "Tap for immediate assistance",
    alertSOSConfirm: "Are you sure you want to trigger SOS? This will notify emergency services and college security.",
    emergencySecurity: "College Security",
    emergencyAntiRagging: "Anti-Ragging Authority",
    emergencyFaculty: "Faculty Support",
    emergencyStudent: "Student Support",
    safeAITitle: "SafeAI Safety Assistant",
    safeAISubtitle: "Ask questions. Understand your options. Stay safe.",
    safeAIDisclaimer: "SafeAI provides guidance and does not replace emergency services, college authorities, medical professionals, or legal authorities.",
    safeAISuggest1: "What should I do if someone is ragging me?",
    safeAISuggest2: "How can I report an incident?",
    safeAISuggest3: "How can I help my friend?",
    safeAISuggest4: "How to handle drug pressure?",
    reportTitle: "Report a Safety Concern",
    reportSubtitle: "You can report safely and securely.",
    reportCategory: "Category",
    reportDescription: "Incident Description",
    reportLocation: "Location",
    reportDate: "Date",
    reportTime: "Time",
    reportAnonymous: "Anonymous Report",
    reportAnonymousDesc: "Your identity will not be shared.",
    reportIdentified: "Identified Report",
    reportIdentifiedDesc: "Provide your details for follow-up.",
    reportSubmit: "Submit Report",
    reportSuccess: "Report Submitted Successfully",
    complaintId: "Complaint ID",
    statusSubmitted: "Submitted",
    statusReview: "Under Review",
    statusAction: "Action Taken",
    statusResolved: "Resolved",
    adminTitle: "Admin Dashboard",
    adminTotalStudents: "Total Students",
    adminReportsReceived: "Reports Received",
    adminPendingReports: "Pending Reports",
    adminResolvedReports: "Resolved Reports",
    adminParticipation: "Participation",
    adminComplaintTrends: "Complaint Trends",
    adminCategoryDistribution: "Category Distribution",
    adminComplaintTable: "Complaint Management",
    adminAnonymousReporter: "Anonymous Reporter",
    searchPlaceholder: "Search safety topics, videos, games...",
    learnTitle: "Learn. Understand. Stay Safe.",
    learnSearch: "Search safety topics...",
    all: "All",
    antiRagging: "Anti-Ragging",
    antiDrug: "Anti-Drug",
    studentSafety: "Student Safety",
    rights: "Rights",
    peerPressure: "Peer Pressure",
    playTitle: "Learn Through Play",
    safeRunTitle: "Safe Run — Break the Chain",
    safeRunDesc: "Jump over peer pressure and drug obstacles to build safety chains.",
    safePuzzleTitle: "Safe Puzzle — Pieces of Safety",
    safePuzzleDesc: "Arrange safety quotes and posters in a tile drag-and-drop grid.",
    safetyLabTitle: "Safety Lab",
    quizTitle: "Awareness Quiz",
    mythFactTitle: "Myth vs Fact",
    scenarioTitle: "What Would You Do?",
    challengeTitle: "Quick Challenge",
    myProgress: "My Progress",
    accuracy: "Accuracy",
    score: "Score"
  },
  ta: {
    appName: "சேஃப்சோன் 360",
    navHome: "முகப்பு",
    navLearn: "கற்றல் &\nகாணல்",
    navPlay: "விளையாடு",
    navLab: "பாதுகாப்பு ஆய்வகம்",
    navReport: "புகார் செய்",
    navHelp: "உதவி & SOS",
    navProfile: "சுயவிவரம்",
    navAdmin: "நிர்வாகக் குழு",
    welcome: "காலை வணக்கம்",
    subtitle: "விழிப்புடன் இருங்கள். தகவலுடன் இருங்கள். பாதுகாப்பாக இருங்கள்.",
    safetyScore: "உங்கள் பாதுகாப்பு மதிப்பெண்",
    awarenessLevel: "விழிப்புணர்வு நிலை",
    currentLevel: "தற்போதைய நிலை",
    learningProgress: "கற்றல் முன்னேற்றம்",
    levelAdvocate: "பாதுகாப்பு ஆதரவாளர்",
    pointsNeeded: "புள்ளிகள் அடுத்த நிலையை அடைய தேவை",
    achievements: "உங்கள் சாதனைகள்",
    points: "பாதுகாப்பு புள்ளிகள்",
    badges: "சின்னங்கள்",
    rewardsTitle: "என் வெகுமதிகள்",
    viewAllRewards: "அனைத்து வெகுமதிகளையும் காண்க",
    dailySafetyTitle: "தினசரி பாதுகாப்பு",
    dailySafetyTip: "யாராவது பாதிக்கப்படும்போது ஒருபோதும் அமைதியாக இருக்க வேண்டாம். பேசுவது உங்களையும் மற்றவர்களையும் பாதுகாக்கும்.",
    continueLearning: "கற்றலைத் தொடரவும்",
    resumeTopic: "தலைப்பைத் தொடர்க",
    continueVideo: "காணொலியைத் தொடர்க",
    continueQuiz: "விளடிவினாவைத் தொடர்க",
    continueGame: "விளையாட்டைத் தொடர்க",
    quickActions: "விரைவான செயல்கள்",
    reportIncident: "சம்பவத்தைப் புகார் செய்",
    emergencyHelp: "அவசர உதவி",
    playNow: "இப்போதே விளையாடு",
    askSafeAI: "சேஃப்ஐ-யிடம் கேள்",
    reportIncidentDesc: "பாதுகாப்பு கவலையை பாதுகாப்பாக புகார் செய்யவும்.",
    emergencyHelpDesc: "உடனடி உதவியைப் பெறுங்கள்.",
    playNowDesc: "விளையாட்டுகள் மூலம் பாதுகாப்பைக் கற்றுக் கொள்ளுங்கள்.",
    askSafeAIDesc: "ஐ-இயங்கும் பாதுகாப்பு வழிகாட்டலைப் பெறுங்கள்.",
    antiRaggingPledge: "2026 போதைப்பொருள் எதிர்ப்பு உறுதிமொழி",
    takePledge: "உறுதிமொழி எடுங்கள்",
    pledgeTaken: "உறுதிமொழி எடுக்கப்பட்டது",
    myReports: "என் புகார்கள்",
    myCertificates: "என் சான்றிதழ்கள்",
    viewCertificate: "சான்றிதழைக் காண்க",
    download: "பதிவிறக்கு",
    share: "பகிர்",
    language: "மொழி",
    accessibility: "அணுகல் அமைப்புகள்",
    textToSpeech: "உரையை-ஒலியாக்குதல்",
    readAloud: "உரக்க வாசி",
    textSize: "எழுத்து அளவு",
    highContrast: "அதிக மாறுபாடு",
    reducedMotion: "குறைக்கப்பட்ட இயக்கம்",
    generalSettings: "அமைப்புகள்",
    logout: "வெளியேறு",
    emergencyTitle: "SOS - நான் ஆபத்தில் உள்ளேன்",
    emergencySubtitle: "உடனடி உதவிக்கு தட்டவும்",
    alertSOSConfirm: "நீங்கள் SOS-ஐத் தூண்ட விரும்புகிறீர்களா? இது அவசர சேவைகளுக்கும் கல்லூரி பாதுகாப்பு அதிகாரிகளுக்கும் அறிவிக்கும்.",
    emergencySecurity: "கல்லூரி பாதுகாப்பு",
    emergencyAntiRagging: "கேலிவதை எதிர்ப்பு ஆணையம்",
    emergencyFaculty: "ஆசிரியர் ஆதரவு",
    emergencyStudent: "மாணவர் ஆதரவு",
    safeAITitle: "சேஃப்ஐ பாதுகாப்பு உதவியாளர்",
    safeAISubtitle: "கேள்விகளைக் கேளுங்கள். விருப்பங்களைப் புரிந்து கொள்ளுங்கள். பாதுகாப்பாக இருங்கள்.",
    safeAIDisclaimer: "சேஃப்ஐ வழிகாட்டலை மட்டுமே வழங்குகிறது, இது அவசர சேவைகள், கல்லூரி அதிகாரிகள், மருத்துவ வல்லுநர்கள் அல்லது சட்ட அதிகாரிகளுக்கு மாற்றாகாது.",
    safeAISuggest1: "யாராவது என்னை கேலிவதை (ragging) செய்தால் நான் என்ன செய்ய வேண்டும்?",
    safeAISuggest2: "ஒரு சம்பவத்தை நான் எப்படி புகார் செய்வது?",
    safeAISuggest3: "என் நண்பருக்கு நான் எப்படி உதவ முடியும்?",
    safeAISuggest4: "போதைப்பொருள் அழுத்தத்தை எவ்வாறு கையாள்வது?",
    reportTitle: "பாதுகாப்பு கவலை புகார்",
    reportSubtitle: "நீங்கள் பாதுகாப்பாகவும் ரகசியமாகவும் புகார் செய்யலாம்.",
    reportCategory: "வகை",
    reportDescription: "சம்பவ விளக்கம்",
    reportLocation: "இடம்",
    reportDate: "தேதி",
    reportTime: "நேரம்",
    reportAnonymous: "அநாமதேய புகார்",
    reportAnonymousDesc: "உங்கள் அடையாளம் பகிரப்படாது.",
    reportIdentified: "அடையாளப்படுத்தப்பட்ட புகார்",
    reportIdentifiedDesc: "தொடர் நடவடிக்கைக்காக விவரங்களை வழங்கவும்.",
    reportSubmit: "புகாரைச் சமர்ப்பி",
    reportSuccess: "புகார் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது",
    complaintId: "புகார் எண்",
    statusSubmitted: "சமர்ப்பிக்கப்பட்டது",
    statusReview: "மதிப்பாய்வில் உள்ளது",
    statusAction: "நடவடிக்கை எடுக்கப்பட்டது",
    statusResolved: "தீர்வு காணப்பட்டது",
    adminTitle: "நிர்வாகக் குழு",
    adminTotalStudents: "மொத்த மாணவர்கள்",
    adminReportsReceived: "பெறப்பட்ட புகார்கள்",
    adminPendingReports: "நிலுவையில் உள்ள புகார்கள்",
    adminResolvedReports: "தீர்க்கப்பட்ட புகார்கள்",
    adminParticipation: "பங்கேற்பு",
    adminComplaintTrends: "புகார் போக்குகள்",
    adminCategoryDistribution: "வகை விநியோகம்",
    adminComplaintTable: "புகார் மேலாண்மை",
    adminAnonymousReporter: "அநாமதேய நபர்",
    searchPlaceholder: "பாதுகாப்பு தலைப்புகள், வீடியோக்கள், விளையாட்டுகளைத் தேடு...",
    learnTitle: "கற்றுக் கொள்ளுங்கள். புரிந்து கொள்ளுங்கள். பாதுகாப்பாக இருங்கள்.",
    learnSearch: "பாதுகாப்புத் தலைப்புகளைத் தேடு...",
    all: "அனைத்தும்",
    antiRagging: "கேலிவதை எதிர்ப்பு",
    antiDrug: "போதைப்பொருள் எதிர்ப்பு",
    studentSafety: "மாணவர் பாதுகாப்பு",
    rights: "உரிமைகள்",
    peerPressure: "தோழமைக் குழு அழுத்தம்",
    playTitle: "விளையாட்டு மூலம் கற்கலாம்",
    safeRunTitle: "சேஃப் ரன் — சங்கிலியை உடை",
    safeRunDesc: "போதைப்பொருள் மற்றும் குழு அழுத்த தடைகளைத் தாண்டி ஓடி பாதுகாப்பை உருவாக்குங்கள்.",
    safePuzzleTitle: "பாதுகாப்பு புதிர் — பாதுகாப்பு துண்டுகள்",
    safePuzzleDesc: "பாதுகாப்பு மேற்கோள்களை ஒழுங்குபடுத்தி புதிரை முடியுங்கள்.",
    safetyLabTitle: "பாதுகாப்பு ஆய்வகம்",
    quizTitle: "விழிப்புணர்வு வினாடி வினா",
    mythFactTitle: "கட்டுக்கதை vs உண்மை",
    scenarioTitle: "நீங்கள் என்ன செய்வீர்கள்?",
    challengeTitle: "விரைவு சவால்",
    myProgress: "என் முன்னேற்றம்",
    accuracy: "துல்லியம்",
    score: "மதிப்பெண்"
  }
};

export const AppProvider = ({ children }) => {
  const [currentView, setCurrentView] = useState(() => {
    const saved = localStorage.getItem('sz_current_view');
    return saved ? saved : 'landing';
  }); // landing, login, signup, home, learn, play, lab, report, help, profile, admin
  const [language, setLanguage] = useState('en'); // en, ta
  const [searchQuery, setSearchQuery] = useState('');
  const [isSafeAIOpen, setIsSafeAIOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(() => {
    const saved = localStorage.getItem('sz_active_tab');
    return saved ? saved : 'home';
  }); // for subviews within the student dashboard layout
  const [profileActiveTab, setProfileActiveTab] = useState('progress'); // progress, rewards, certificates, pledge, reports, accessibility, settings
  const [theme, setTheme] = useState('dark'); // dark mode default

  // Accessibility Settings
  const [accessibility, setAccessibility] = useState({
    textToSpeech: false,
    readAloud: false,
    textSize: 'normal', // normal, large, huge
    highContrast: false,
    reducedMotion: false,
  });

  // User Profile & Gamification Progress (from localStorage or default)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('sz_user');
    return saved ? JSON.parse(saved) : {
      id: "SZ-9830",
      name: "Alex Johnson",
      email: "alex.j@college.edu",
      college: "State Technological University",
      department: "Computer Science & Engineering",
      year: "3rd Year",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
      safetyScore: 82,
      points: 850,
      level: 5,
      lessonsCompleted: 4,
      videosCompleted: 2,
      quizzesCompleted: 3,
      gamesCompleted: 5,
      pledgeCompleted: false,
      pledgeDate: null,
    };
  });

  // Badges structure (from localStorage or default)
  const [badges, setBadges] = useState(() => {
    const saved = localStorage.getItem('sz_badges');
    return saved ? JSON.parse(saved) : [
      { id: 'starter', title: '🛡️ Safety Starter', desc: 'Completed first safety lesson.', points: 50, unlocked: true },
      { id: 'learner', title: '🧠 Awareness Learner', desc: 'Completed 5 awareness topics.', points: 100, unlocked: true },
      { id: 'decider', title: '🎯 Smart Decision Maker', desc: 'Completed scenario challenges.', points: 75, unlocked: true },
      { id: 'drugfree', title: '🚫 Drug-Free Champion', desc: 'Completed anti-drug learning path.', points: 150, unlocked: false, progress: 60 },
      { id: 'advocate', title: '⭐ Safety Advocate', desc: 'Completed advanced safety activities.', points: 200, unlocked: false, progress: 80 },
      { id: 'hero', title: '🏆 SafeZone Hero', desc: 'Reached the highest achievement level.', points: 300, unlocked: false, progress: 30 },
    ];
  });

  // Certificates (from localStorage or default)
  const [certificates, setCertificates] = useState(() => {
    const saved = localStorage.getItem('sz_certificates');
    return saved ? JSON.parse(saved) : [
      { id: 'CERT-360-01', title: 'Anti-Ragging Awareness & Rights Compliance', date: '2026-05-14', score: '92%', code: 'SZ360-RAG-9821' }
    ];
  });

  // Mock Notification Center (from localStorage or default)
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('sz_notifications');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: '🎉 Badge unlocked!', message: 'Congratulations! You earned Safety Starter.', time: '2 hours ago', read: false },
      { id: 2, title: '📚 Learning reminder', message: 'You have one anti-ragging module remaining.', time: '1 day ago', read: true },
      { id: 3, title: '🏆 Rewards', message: 'You earned 50 Safety Points for Quiz completion.', time: '2 days ago', read: true }
    ];
  });

  // Report History — real submissions only (persisted in localStorage, no fake seed data)
  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('sz_reports');
    return saved ? JSON.parse(saved) : [];
  });

  // Global Toast State
  const [toast, setToast] = useState(null);

  // Global SOS States
  const [sosActivated, setSosActivated] = useState(false);
  const [sosCountdown, setSosCountdown] = useState(5);
  const [sosTimerId, setSosTimerId] = useState(null);

  const showToast = (title, message, type = 'success') => {
    setToast({ title, message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const triggerSos = () => {
    if (sosActivated) return;
    setCurrentView('student-dashboard');
    setActiveTab('help');
    setSosActivated(true);
    setSosCountdown(5);
    try {
      speakText("Triggering SOS countdown.");
    } catch (e) {}

    const interval = setInterval(() => {
      setSosCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          showToast("SOS Triggered! 🚨", "Campus security and emergency nodes notified of your GPS coordinates.");
          setSosActivated(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    setSosTimerId(interval);
  };

  const cancelSos = () => {
    if (sosTimerId) {
      clearInterval(sosTimerId);
    }
    setSosActivated(false);
    showToast("SOS Cancelled", "Emergency alert cancelled.");
  };

  useEffect(() => {
    return () => {
      if (sosTimerId) clearInterval(sosTimerId);
    };
  }, [sosTimerId]);

  // Watchers to write updates back to localStorage
  useEffect(() => {
    localStorage.setItem('sz_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('sz_reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('sz_current_view', currentView);
  }, [currentView]);

  useEffect(() => {
    localStorage.setItem('sz_active_tab', activeTab);
  }, [activeTab]);

  // ===== Real-time cross-tab sync =====
  // If another browser tab (e.g. an Admin reviewing reports, or the same
  // student on another device session) updates the shared report log,
  // reflect it here immediately — no manual refresh needed.
  useEffect(() => {
    const handleStorageSync = (e) => {
      if (e.key === 'sz_reports' && e.newValue) {
        try {
          setReports(JSON.parse(e.newValue));
        } catch (err) {
          console.error('Failed to sync reports across tabs', err);
        }
      }
    };
    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  useEffect(() => {
    localStorage.setItem('sz_badges', JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem('sz_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('sz_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Add points and check levels
  const addPoints = (amount) => {
    setUser(prev => {
      const newPoints = prev.points + amount;
      // Level calculations: every 200 points is a level
      const calculatedLevel = Math.floor(newPoints / 200) + 1;
      let scoreIncrement = 0;
      if (calculatedLevel > prev.level) {
        scoreIncrement = Math.min(100 - prev.safetyScore, 5);
        showToast(
          language === 'en' ? "Level Up! 🎉" : "நிலை உயர்ந்தது! 🎉",
          language === 'en' 
            ? `Alex is now Level ${calculatedLevel} - Safety Advocate!`
            : `அலெக்ஸ் இப்போது நிலை ${calculatedLevel} ஐ அடைந்துள்ளார்!`
        );
      }
      return {
        ...prev,
        points: newPoints,
        level: calculatedLevel,
        safetyScore: Math.min(100, prev.safetyScore + scoreIncrement)
      };
    });
  };

  // Unlock badges
  const unlockBadge = (badgeId) => {
    let unlockedBadgeName = '';
    setBadges(prev => prev.map(badge => {
      if (badge.id === badgeId && !badge.unlocked) {
        unlockedBadgeName = badge.title;
        addPoints(badge.points);
        addNotification(
          `🏆 Badge Unlocked!`,
          `Congratulations! You earned "${badge.title}" badge.`
        );
        return { ...badge, unlocked: true, progress: 100 };
      }
      return badge;
    }));

    if (unlockedBadgeName) {
      showToast(
        language === 'en' ? "New Badge Unlocked! 🏆" : "புதிய சின்னம் வென்றார்! 🏆",
        language === 'en' 
          ? `You earned "${unlockedBadgeName}" and +${badges.find(b => b.id === badgeId).points} points!`
          : `நீங்கள் "${unlockedBadgeName}" மற்றும் +${badges.find(b => b.id === badgeId).points} புள்ளிகளைப் பெற்றுள்ளீர்கள்!`
      );
    }
  };

  // Complete Pledge
  const completePledge = () => {
    if (!user.pledgeCompleted) {
      const today = new Date().toISOString().split('T')[0];
      setUser(prev => ({
        ...prev,
        pledgeCompleted: true,
        pledgeDate: today
      }));
      addPoints(100);
      unlockBadge('decider');
      addNotification("🇮🇳 Pledge Completed", "You took the 2026 Anti-Drug Pledge. Let's make campus safe!");
      
      // Add a Certificate
      setCertificates(prev => [
        ...prev,
        {
          id: 'CERT-360-02',
          title: 'National Anti-Drug Pledge & Support Compliance',
          date: today,
          score: '100%',
          code: `SZ360-DRG-${Math.floor(1000 + Math.random() * 9000)}`
        }
      ]);
    }
  };

  // Submit incident report
  const submitReport = (reportData) => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const newId = `SZ360-2026-${randomNum}`;
    const today = new Date().toISOString().split('T')[0];
    
    const newReport = {
      complaintId: newId,
      category: reportData.category,
      description: reportData.description,
      location: reportData.location,
      date: reportData.date || today,
      time: reportData.time || "12:00",
      anonymous: reportData.anonymous,
      status: "Submitted",
      lastUpdate: today,
      timeline: [
        { label: "Submitted", date: today, desc: "Report received securely.", active: true },
        { label: "Under Review", date: "", desc: "Assigned to safety board.", active: false },
        { label: "Action Taken", date: "", desc: "", active: false },
        { label: "Resolved", date: "", desc: "", active: false },
      ]
    };

    setReports(prev => [newReport, ...prev]);
    addPoints(50); // reward points for reporting a safety concern
    addNotification("📝 Report Submitted", `Your report ${newId} has been successfully submitted.`);
    return newId;
  };

  // Add Notification
  const addNotification = (title, message) => {
    setNotifications(prev => [
      {
        id: Date.now(),
        title,
        message,
        time: 'Just now',
        read: false
      },
      ...prev
    ]);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Accessibility Toggles
  const toggleAccessibilityField = (field) => {
    setAccessibility(prev => {
      const updated = { ...prev, [field]: !prev[field] };
      
      // Handle speech syntheses toggle
      if (field === 'readAloud' && !updated.readAloud) {
        window.speechSynthesis?.cancel();
      }
      return updated;
    });
  };

  const updateTextSize = (size) => {
    setAccessibility(prev => ({ ...prev, textSize: size }));
  };

  // Update Theme
  const toggleTheme = () => {
    setTheme('dark');
    document.body.classList.add('dark');
  };

  // Admin capabilities
  const updateReportStatus = (id, newStatus) => {
    const today = new Date().toISOString().split('T')[0];
    setReports(prev => prev.map(rep => {
      if (rep.complaintId === id) {
        // Construct updated timeline
        const updatedTimeline = rep.timeline.map((item, idx) => {
          // Submitted is index 0, Under Review is index 1, Action Taken is index 2, Resolved is index 3
          const statusOrder = ["Submitted", "Under Review", "Action Taken", "Resolved"];
          const currentStatusIdx = statusOrder.indexOf(newStatus);
          
          if (statusOrder.indexOf(item.label) <= currentStatusIdx) {
            return {
              ...item,
              active: true,
              date: item.date || today,
              desc: item.desc || `Report updated to: ${item.label}`
            };
          }
          return item;
        });

        // Add user notification if it's Alex's report
        if (!rep.anonymous) {
          addNotification(
            "📝 Report Update",
            `Your report ${id} status has been updated to "${newStatus}".`
          );
        }

        return {
          ...rep,
          status: newStatus,
          lastUpdate: today,
          timeline: updatedTimeline
        };
      }
      return rep;
    }));
    showToast("Admin Action", `Report ${id} status updated to ${newStatus}.`);
  };

  // Translate helper
  const t = (key) => {
    if (translations[language] && translations[language][key]) {
      return translations[language][key];
    }
    return translations['en'][key] || key;
  };

  // Sync theme with page body class on load
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [theme]);

  // Accessibility Text Size sync
  useEffect(() => {
    const sizeClasses = ['text-size-normal', 'text-size-large', 'text-size-huge'];
    document.documentElement.classList.remove(...sizeClasses);
    document.documentElement.classList.add(`text-size-${accessibility.textSize}`);
  }, [accessibility.textSize]);

  // Accessibility High Contrast sync
  useEffect(() => {
    if (accessibility.highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  }, [accessibility.highContrast]);

  // Accessibility Read Aloud
  const speakText = (text) => {
    if (!accessibility.readAloud) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'ta' ? 'ta-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <AppContext.Provider value={{
      currentView, setCurrentView,
      language, setLanguage,
      searchQuery, setSearchQuery,
      isSafeAIOpen, setIsSafeAIOpen,
      activeTab, setActiveTab,
      profileActiveTab, setProfileActiveTab,
      theme, toggleTheme,
      accessibility, toggleAccessibilityField, updateTextSize,
      user, setUser, addPoints, unlockBadge, completePledge,
      badges, setBadges,
      certificates,
      notifications, markAllNotificationsRead, clearNotifications, addNotification,
      reports, submitReport, updateReportStatus,
      toast, showToast, setToast,
      speakText,
      sosActivated, setSosActivated,
      sosCountdown, setSosCountdown,
      triggerSos, cancelSos,
      t
    }}>
      {children}
    </AppContext.Provider>
  );
};
