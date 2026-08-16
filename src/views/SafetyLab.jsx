import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Brain, 
  HelpCircle, 
  Check, 
  X, 
  ShieldAlert, 
  Sparkles, 
  ArrowRight, 
  RotateCcw, 
  Info, 
  Lightbulb, 
  BookOpen, 
  User, 
  Layers, 
  AlertTriangle,
  Pencil,
  Ruler,
  Paperclip,
  Scissors,
  Eraser,
  Notebook,
  Flame,
  Award,
  Clock,
  Heart
} from 'lucide-react';

export default function SafetyLab() {
  const { addPoints, showToast, t } = useApp();
  const [activeSubTab, setActiveSubTab] = useState('quiz'); // quiz, myth, scenarios
  const [labXP, setLabXP] = useState(350);
  const [streakCount, setStreakCount] = useState(3); // 3-day learning streak

  return (
    <div className="space-y-8 pb-12 relative overflow-hidden">
      
      {/* FLOATING LAB ELEMENTS IN BACKGROUND (STATIONERY - MULTI-COLOR UI) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
        {/* Brain */}
        <div className="absolute top-10 left-10 text-amber-500/20 dark:text-amber-500/10 animate-float-slow">
          <Brain className="w-16 h-16" />
        </div>
        {/* Lightbulb */}
        <div className="absolute top-1/4 right-8 text-amber-500/20 dark:text-amber-500/10 animate-float-medium">
          <Lightbulb className="w-12 h-12 fill-amber-500/5" />
        </div>
        {/* Notebook */}
        <div className="absolute bottom-24 left-8 text-orange-500/20 dark:text-orange-500/10 animate-float-slow">
          <Notebook className="w-12 h-12" />
        </div>
        {/* BookOpen */}
        <div className="absolute bottom-1/3 left-1/4 text-amber-500/20 dark:text-amber-500/10 animate-float-medium">
          <BookOpen className="w-14 h-14" />
        </div>
        {/* Pencil */}
        <div className="absolute top-20 right-1/4 text-yellow-500/25 dark:text-yellow-500/10 animate-float-slow">
          <Pencil className="w-10 h-10" />
        </div>
        {/* Ruler */}
        <div className="absolute top-1/2 left-12 text-yellow-500/20 dark:text-yellow-500/10 animate-float-medium">
          <Ruler className="w-12 h-12" />
        </div>
        {/* Paperclip */}
        <div className="absolute bottom-12 right-12 text-amber-500/20 dark:text-amber-500/10 animate-float-slow">
          <Paperclip className="w-10 h-10" />
        </div>
        {/* Scissors */}
        <div className="absolute bottom-1/3 right-1/3 text-red-500/15 dark:text-red-500/8 animate-float-medium">
          <Scissors className="w-10 h-10" />
        </div>
        {/* Eraser */}
        <div className="absolute top-1/3 left-1/3 text-amber-500/20 dark:text-amber-500/10 animate-float-slow">
          <Eraser className="w-10 h-10" />
        </div>
        {/* Sparkles */}
        <div className="absolute bottom-12 left-1/3 text-emerald-500/25 dark:text-emerald-500/10 animate-float-medium">
          <Sparkles className="w-8 h-8 fill-emerald-500/5" />
        </div>
        {/* Subtle background multi-color particles */}
        <div className="absolute top-12 left-1/3 w-3 h-3 bg-amber-500/15 rounded-full animate-pulse-safe" />
        <div className="absolute top-1/4 left-2/3 w-2.5 h-2.5 bg-emerald-500/20 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-1/4 left-10 w-2 h-2 bg-amber-500/25 rounded-full animate-bounce" />
        <div className="absolute bottom-12 right-1/4 w-3.5 h-3.5 bg-amber-500/20 rounded-full animate-pulse-safe" />
      </div>

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            {t('safetyLabTitle')}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1 font-medium leading-normal">
            Resolve scenarios, overturn myths, and complete chalkboard quiz streaks to level up.
          </p>
        </div>
      </div>

      {/* STATIONS MENU OVERVIEW */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 relative z-10">
        
        {/* Station 1: Quiz Lab */}
        <button
          onClick={() => setActiveSubTab('quiz')}
          className={`p-5 rounded-3xl text-left border flex flex-col justify-between h-36 transition-all outline-none relative overflow-hidden group hover:scale-[1.01] ${
            activeSubTab === 'quiz'
              ? 'bg-gradient-to-br from-amber-600 to-orange-700 border-amber-500 text-white shadow-lg shadow-orange-650/20 ring-2 ring-amber-400'
              : 'bg-white dark:bg-darkbg-card border-slate-200 dark:border-gold/15 text-slate-800 dark:text-slate-350 hover:border-amber-300'
          }`}
        >
          <div className="absolute -top-6 -right-6 w-16 h-16 bg-white/5 rounded-full group-hover:scale-125 transition-transform" />
          <div className={`p-2 rounded-2xl w-fit ${activeSubTab === 'quiz' ? 'bg-white/10 text-white' : 'bg-amber-50 dark:bg-amber-950/30 text-amber-500'}`}>
            <HelpCircle className="w-5.5 h-5.5" />
          </div>
          <div>
            <h4 className="text-[9px] font-black uppercase tracking-wider">Station 01</h4>
            <h3 className="text-xs sm:text-sm font-extrabold mt-0.5">{t('quizTitle')}</h3>
            <p className={`text-[10px] mt-0.5 ${activeSubTab === 'quiz' ? 'text-amber-200' : 'text-slate-400'}`}>
              Time challenge chalkboard testing.
            </p>
          </div>
        </button>

        {/* Station 2: Truth Scanner */}
        <button
          onClick={() => setActiveSubTab('myth')}
          className={`p-5 rounded-3xl text-left border flex flex-col justify-between h-36 transition-all outline-none relative overflow-hidden group hover:scale-[1.01] ${
            activeSubTab === 'myth'
              ? 'bg-gradient-to-br from-emerald-600 to-amber-700 border-emerald-500 text-white shadow-lg shadow-emerald-650/20 ring-2 ring-emerald-400'
              : 'bg-white dark:bg-darkbg-card border-slate-200 dark:border-gold/15 text-slate-850 dark:text-slate-350 hover:border-emerald-300'
          }`}
        >
          <div className="absolute -top-6 -right-6 w-16 h-16 bg-white/5 rounded-full group-hover:scale-125 transition-transform" />
          <div className={`p-2 rounded-2xl w-fit ${activeSubTab === 'myth' ? 'bg-white/10 text-white' : 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500'}`}>
            <Layers className="w-5.5 h-5.5" />
          </div>
          <div>
            <h4 className="text-[9px] font-black uppercase tracking-wider">Station 02</h4>
            <h3 className="text-xs sm:text-sm font-extrabold mt-0.5">{t('mythFactTitle')}</h3>
            <p className={`text-[10px] mt-0.5 ${activeSubTab === 'myth' ? 'text-emerald-200' : 'text-slate-400'}`}>
              Animated 3D myth-buster scanner.
            </p>
          </div>
        </button>

        {/* Station 3: Decision Room */}
        <button
          onClick={() => setActiveSubTab('scenarios')}
          className={`p-5 rounded-3xl text-left border flex flex-col justify-between h-36 transition-all outline-none relative overflow-hidden group hover:scale-[1.01] ${
            activeSubTab === 'scenarios'
              ? 'bg-gradient-to-br from-amber-500 to-orange-600 border-amber-450 text-white shadow-lg shadow-orange-650/20 ring-2 ring-amber-400'
              : 'bg-white dark:bg-darkbg-card border-slate-200 dark:border-gold/15 text-slate-850 dark:text-slate-355 hover:border-amber-300'
          }`}
        >
          <div className="absolute -top-6 -right-6 w-16 h-16 bg-white/5 rounded-full group-hover:scale-125 transition-transform" />
          <div className={`p-2 rounded-2xl w-fit ${activeSubTab === 'scenarios' ? 'bg-white/10 text-white' : 'bg-amber-50 dark:bg-amber-950/30 text-amber-500'}`}>
            <Brain className="w-5.5 h-5.5" />
          </div>
          <div>
            <h4 className="text-[9px] font-black uppercase tracking-wider">Station 03</h4>
            <h3 className="text-xs sm:text-sm font-extrabold mt-0.5">{t('scenarioTitle')}</h3>
            <p className={`text-[10px] mt-0.5 ${activeSubTab === 'scenarios' ? 'text-amber-100' : 'text-slate-400'}`}>
              Dilemma health heart decision simulator.
            </p>
          </div>
        </button>

      </div>

      {/* ACTIVE SCREEN FRAME */}
      <div className="relative z-10">
        {activeSubTab === 'quiz' && <QuizLab addPoints={addPoints} showToast={showToast} setLabXP={setLabXP} />}
        {activeSubTab === 'myth' && <MythFactLab setLabXP={setLabXP} showToast={showToast} />}
        {activeSubTab === 'scenarios' && <ScenarioLab addPoints={addPoints} showToast={showToast} setLabXP={setLabXP} />}
      </div>

    </div>
  );
}

// ----------------------------------------------------
// 1. AWARENESS QUIZ CHALLENGE ZONE (GREEN CHALKBOARD THEME)
// ----------------------------------------------------
function QuizLab({ addPoints, showToast, setLabXP }) {
  const questions = [
    {
      q: "Which of the following activities constitutes ragging under national regulations?",
      options: [
        "A senior helping a junior study in the library.",
        "Forcing a junior to perform menial tasks or dance against their consent.",
        "Organizing an official department freshers orientation party.",
        "Suggesting a classmate join the campus sports club."
      ],
      answer: 1,
      explain: "Any act that violates a student's consent, dignity, or mental comfort constitutes ragging and is strictly illegal."
    },
    {
      q: "What is the primary action you should take if you experience ragging on campus?",
      options: [
        "Ignore it and hope it stops after some days.",
        "Submit a secure anonymous report on SafeZone 360 or alert the anti-ragging cell.",
        "Keep silent and avoid going to classes.",
        "Confront the seniors physically with friends."
      ],
      answer: 1,
      explain: "Promptly reporting through SafeZone 360 or notifying the anti-ragging committee ensures swift action while protecting your privacy."
    },
    {
      q: "If a peer repeatedly pressures you to consume an unknown pill or drug, what is the best exit strategy?",
      options: [
        "Take it just once to fit into the social circle.",
        "Aggressively argue with them in public.",
        "Decline firmly, exit the situation immediately, and advise a safety counselor.",
        "Accept it but secretly throw it away later."
      ],
      answer: 2,
      explain: "A firm, clear 'No' followed by immediate departure is the safest defense. Alerting counselors prevents future pressure on others."
    },
    {
      q: "Is campus authority bound to hide the identity of a student reporting a drug concern?",
      options: [
        "No, the identity must be published on notice boards.",
        "Only if the student pays a security deposit.",
        "Yes, reporting cells must preserve absolute confidentiality to protect students.",
        "Yes, but only if the incident happened off-campus."
      ],
      answer: 2,
      explain: "Confidentiality is legally guaranteed to protect student reporters from peer backlash or harassment."
    },
    {
      q: "What does a circular Safety Score of 85% indicate on your dashboard?",
      options: [
        "You failed 15% of your exams.",
        "You are highly aware, participate in safety quizzes, and maintain safe habits.",
        "You submitted 85 false reports.",
        "You have been banned from campus for safety violations."
      ],
      answer: 1,
      explain: "Your safety score represents your progress in completing safety quizzes, pledges, and learning courses."
    }
  ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Time & Combo counters
  const [timeLeft, setTimeLeft] = useState(15);
  const [streakCombo, setStreakCombo] = useState(0);

  // Countdown timer effect
  useEffect(() => {
    if (quizFinished || isAnswered) return;

    if (timeLeft <= 0) {
      // Auto submit incorrect choice when timer reaches 0
      setIsAnswered(true);
      setStreakCombo(0);
      showToast("Time's Up! ⏰", "Speed limits exceeded: question flagged incorrect.");
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, isAnswered, quizFinished]);

  const handleSelect = (idx) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
  };

  const handleNext = () => {
    const correct = selectedOpt === questions[currentIdx].answer;
    if (correct) {
      setScore(prev => prev + 1);
      setStreakCombo(prev => prev + 1);
    } else {
      setStreakCombo(0);
    }

    setIsAnswered(false);
    setSelectedOpt(null);
    setTimeLeft(15); // reset timer

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setQuizFinished(true);
      const quizXP = Math.round((score / questions.length) * 75) + (streakCombo * 10);
      if (quizXP > 0) {
        addPoints(quizXP);
        setLabXP(prev => prev + quizXP);
        showToast("Quiz Finished! 🏆", `Earned +${quizXP} Safety Points for completing the quiz!`);
      }
    }
  };

  const restartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setTimeLeft(15);
    setStreakCombo(0);
  };

  if (quizFinished) {
    const accuracy = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-emerald-950 border-8 border-amber-900 p-8 rounded-3xl text-center max-w-md mx-auto space-y-6 text-white shadow-2xl">
        <div className="p-3 bg-amber-500/10 text-amber-500 rounded-full w-fit mx-auto animate-bounce">
          <Award className="w-10 h-10 fill-amber-500/15" />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-slate-100">Quiz Completed</h3>
          <p className="text-xs text-slate-400 mt-1">XP Points card updated</p>
        </div>

        <div className="grid grid-cols-2 gap-4 border-y border-emerald-900 py-4 text-xs font-semibold">
          <div>
            <p className="text-slate-400">Score & Accuracy</p>
            <p className="text-lg font-black text-white mt-1">{score} / {questions.length} ({accuracy}%)</p>
          </div>
          <div>
            <p className="text-slate-400">XP Gained</p>
            <p className="text-lg font-black text-amber-400 mt-1">+{Math.round((score / questions.length) * 75) + 50} Points</p>
          </div>
        </div>

        <button
          onClick={restartQuiz}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors outline-none"
        >
          <RotateCcw className="w-4.5 h-4.5" />
          <span>Retake Quiz Challenge</span>
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIdx];

  return (
    <div className="bg-emerald-950 border-8 border-amber-900 p-6 sm:p-8 rounded-3xl shadow-2xl max-w-xl mx-auto space-y-6 text-white relative">
      
      {/* Chalkboard Header */}
      <div className="flex justify-between items-center text-[10px] font-bold text-slate-350 tracking-wider">
        <span>🧪 QUESTION {currentIdx + 1} OF {questions.length}</span>
        
        {/* Timer countdown indicator */}
        <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1 rounded-xl text-[10px] text-amber-500 font-extrabold border border-slate-800">
          <Clock className="w-3.5 h-3.5 animate-pulse" />
          <span>{timeLeft}s Left</span>
        </div>
      </div>

      {/* Progress Line */}
      <div className="w-full bg-emerald-950 border border-emerald-900 h-1.5 rounded-full overflow-hidden">
        <div 
          className="bg-amber-500 h-full rounded-full transition-all duration-300 shadow-inner"
          style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Streak Combo banner */}
      {streakCombo > 1 && (
        <div className="flex items-center gap-1.5 bg-amber-500/10 text-amber-500 px-3.5 py-1.5 rounded-2xl w-fit text-xs font-black animate-pulse border border-amber-500/25">
          <Flame className="w-4 h-4 fill-amber-500" />
          <span>🔥 STREAK COMBO ×{streakCombo}</span>
        </div>
      )}

      {/* Question */}
      <h3 className="text-base sm:text-lg font-bold leading-relaxed font-serif text-slate-100 italic">
        " {currentQ.q} "
      </h3>

      {/* Wooden-styled Options */}
      <div className="space-y-3">
        {currentQ.options.map((opt, oIdx) => {
          const isSelected = selectedOpt === oIdx;
          let optStyle = 'border-emerald-900 bg-slate-950 text-slate-300 hover:border-amber-700 hover:bg-slate-900/40';
          
          if (isSelected) {
            optStyle = 'border-amber-500 bg-amber-950/40 text-amber-300 font-bold';
          }
          if (isAnswered) {
            if (oIdx === currentQ.answer) {
              optStyle = 'border-success bg-success/15 text-success font-bold';
            } else if (isSelected) {
              optStyle = 'border-danger bg-danger/15 text-danger font-bold';
            } else {
              optStyle = 'border-emerald-950 opacity-40 text-slate-500 bg-slate-950';
            }
          }

          return (
            <button
              key={oIdx}
              onClick={() => handleSelect(oIdx)}
              disabled={isAnswered}
              className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between outline-none ${optStyle}`}
            >
              <span>{opt}</span>
              {isAnswered && oIdx === currentQ.answer && <Check className="w-4 h-4 text-success" />}
              {isAnswered && isSelected && oIdx !== currentQ.answer && <X className="w-4 h-4 text-danger" />}
            </button>
          );
        })}
      </div>

      {/* Rationale description */}
      {isAnswered && (
        <div className="bg-slate-950 border border-dashed border-amber-500/50 p-4 rounded-2xl text-xs leading-normal">
          <p className="font-bold text-amber-400 flex items-center gap-1.5 mb-1">
            <Info className="w-4 h-4" />
            <span>Explanation Note</span>
          </p>
          <p className="text-slate-400 leading-relaxed font-semibold">
            {currentQ.explain}
          </p>
        </div>
      )}

      {/* Confirm CTA */}
      <button
        onClick={() => {
          if (selectedOpt === null && !isAnswered) return;
          if (!isAnswered) {
            setIsAnswered(true);
          } else {
            handleNext();
          }
        }}
        disabled={selectedOpt === null && !isAnswered}
        className={`w-full py-3.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
          selectedOpt === null && !isAnswered
            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
            : 'bg-amber-600 hover:bg-amber-700 text-white shadow-lg'
        }`}
      >
        <span>{!isAnswered ? "Write Chalkboard Answer" : (currentIdx + 1 === questions.length ? "Submit Chalkboard" : "Next Slide")}</span>
        <ArrowRight className="w-4 h-4" />
      </button>

    </div>
  );
}

// ----------------------------------------------------
// 2. MYTH VS FACT SCANNER (3D FLIP CARDS & RADAR GRID)
// ----------------------------------------------------
function MythFactLab({ setLabXP, showToast }) {
  const cards = [
    {
      statement: "Ragging helps juniors open up and bond effectively with senior students.",
      type: "Myth",
      rationale: "Ragging causes deep psychological trauma, instills fear, and breaks campus harmony. True bonding occurs through peer mentoring, student clubs, and healthy department interactions."
    },
    {
      statement: "An anonymous report protects your safety data, and authorities will investigate.",
      type: "Fact",
      rationale: "National UGC rules require college authorities to investigate every report, including anonymous submissions, while keeping the informant's identity secure."
    },
    {
      statement: "Consuming drugs occasionally during exams aids focus and has no harmful effects.",
      type: "Myth",
      rationale: "Any illicit substance use leads to cognitive decline, addiction risk, and legal prosecution. Balanced sleep and study schedules are the only healthy focus tools."
    },
    {
      statement: "Vaping is a completely harmless, non-addictive alternative to smoking cigarettes.",
      type: "Myth",
      rationale: "E-cigarettes contain nicotine and heavy metals, causing lung damage and chemical addiction. They are not a safe or healthy alternative."
    },
    {
      statement: "Colleges are legally mandated to have an Anti-Ragging Committee and Squad.",
      type: "Fact",
      rationale: "UGC regulations demand all higher education institutions to maintain functional anti-ragging committees, squads, and monitoring cells with external members."
    },
    {
      statement: "Peer pressure is only hard to resist because of a lack of personal willpower.",
      type: "Myth",
      rationale: "Peer pressure leverages deep psychological needs for social belonging. Setting clear boundaries and seeking supportive social circles are active strategies, not just willpower."
    },
    {
      statement: "Severe cases of ragging can result in criminal prosecution and prison sentences.",
      type: "Fact",
      rationale: "Under anti-ragging laws, severe offences are cognizable criminal acts punishable by rustication, heavy fines, and imprisonment up to several years."
    },
    {
      statement: "Marijuana is entirely natural, so it is safe to use and cannot cause addiction.",
      type: "Myth",
      rationale: "Although derived from a plant, THC alters brain chemistry and can lead to substance use disorder, memory impairment, and mental health challenges."
    },
    {
      statement: "You can report safety concerns on behalf of a friend or classmate.",
      type: "Fact",
      rationale: "SafeZone 360 and college squads encourage peer reporting. You can submit details to help protect others from ongoing peer pressure or harassment."
    },
    {
      statement: "Only the student who directly initiates ragging is liable to be punished.",
      type: "Myth",
      rationale: "Any student who actively abets, participates in, or acts as a silent bystander during ragging is equally liable to disciplinary action and legal penalties."
    }
  ];

  const [idx, setIdx] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [userGuess, setUserGuess] = useState(null); // 'Myth' or 'Fact'

  const handleNext = () => {
    setReveal(false);
    setUserGuess(null);
    setIdx((idx + 1) % cards.length);
  };

  const handleGuess = (guess) => {
    setUserGuess(guess);
    setReveal(true);
    const correct = guess === cards[idx].type;
    if (correct) {
      setLabXP(prev => prev + 50);
      showToast("Correct Answer! 🎯", "Earned +50 XP for detecting the statement type!");
    } else {
      showToast("Incorrect, but let's learn! 💡", "Read the rationale details on the back of the card.");
    }
  };

  const currentCard = cards[idx];
  const isCorrect = userGuess === currentCard.type;

  return (
    <div className="space-y-6 max-w-sm mx-auto">
      
      {/* 3D Flip Card Container */}
      <div className="perspective-1000 w-full h-[340px] relative">
        <div 
          className={`w-full h-full duration-700 preserve-3d relative ${reveal ? 'rotate-y-180' : ''}`}
        >
          
          {/* FRONT FACE (Myth / Fact Question Card) */}
          <div className={`backface-hidden absolute inset-0 w-full h-full bg-gradient-to-br from-slate-50 via-white to-amber-50/30 dark:from-darkbg-card dark:via-darkbg-card dark:to-orange-950/15 border-4 border-slate-200 dark:border-gold/15 rounded-3xl p-6 flex flex-col justify-between items-center text-center shadow-lg relative overflow-hidden ${reveal ? 'pointer-events-none' : ''}`}>
            {/* Hologram/Radar Grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-[size:100%_10px] pointer-events-none" />
            
            <div className="flex justify-between items-center w-full relative z-10">
              <span className="text-[10px] text-slate-400 font-extrabold tracking-wider">
                TRUTH DEBATE {idx + 1} OF {cards.length}
              </span>
              <span className="bg-primary/10 text-primary text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                GUESS THE TYPE
              </span>
            </div>
            
            <div className="space-y-4 relative z-10 py-4">
              <HelpCircle className="w-10 h-10 text-primary/80 mx-auto animate-pulse" />
              <p className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-white leading-relaxed italic">
                " {currentCard.statement} "
              </p>
            </div>

            {/* TWO LARGE INTERACTIVE OPTIONS */}
            <div className="grid grid-cols-2 gap-3 w-full relative z-10">
              <button
                onClick={() => handleGuess('Myth')}
                className="py-3 bg-gradient-to-br from-red-500 to-red-600 hover:from-red-650 hover:to-red-700 text-white rounded-xl text-xs font-black shadow-md hover:scale-102 active:scale-98 transition-all outline-none"
              >
                🚫 IT'S A MYTH
              </button>
              <button
                onClick={() => handleGuess('Fact')}
                className="py-3 bg-gradient-to-br from-emerald-500 to-amber-600 hover:from-emerald-650 hover:to-amber-700 text-white rounded-xl text-xs font-black shadow-md hover:scale-102 active:scale-98 transition-all outline-none"
              >
                ✅ IT'S A FACT
              </button>
            </div>
          </div>

          {/* BACK FACE (Evaluation & Rationale details) */}
          <div className={`backface-hidden rotate-y-180 absolute inset-0 w-full h-full bg-white dark:bg-darkbg-card rounded-3xl p-6 flex flex-col justify-between items-center text-center shadow-lg border-4 ${
            isCorrect ? 'border-emerald-500/50' : 'border-red-500/50'
          } ${!reveal ? 'pointer-events-none' : ''}`}>
            <div className="flex justify-between items-center w-full">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">DEBATE SCAN COMPLETED</span>
              <span className={`px-3 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                currentCard.type === 'Myth' ? 'bg-danger/10 text-danger' : 'bg-success/10 text-success'
              }`}>
                Actual: {currentCard.type}
              </span>
            </div>

            {/* Answer check indicators */}
            <div className="my-2 space-y-1 text-center">
              {isCorrect ? (
                <div className="flex items-center justify-center gap-1.5 text-success font-black text-sm">
                  <Check className="w-5 h-5" />
                  <span>CORRECT GUESS (+50 XP)</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-1.5 text-danger font-black text-sm">
                  <X className="w-5 h-5" />
                  <span>INCORRECT GUESS</span>
                </div>
              )}
            </div>

            {/* Explanation Note box */}
            <div className="bg-slate-50 dark:bg-[#100b06]/60 p-4 rounded-xl text-xs text-left border border-slate-100 dark:border-gold/15 w-full overflow-y-auto max-h-40">
              <p className="font-extrabold text-slate-700 dark:text-slate-200 mb-1 flex items-center gap-1 text-[10px] uppercase">
                <Info className="w-3.5 h-3.5 text-primary" />
                <span>Fact & Rationale</span>
              </p>
              <p className="text-slate-550 dark:text-slate-400 leading-relaxed font-semibold mt-1">
                {currentCard.rationale}
              </p>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-slate-900 hover:bg-slate-850 dark:bg-[#1c140b] dark:hover:bg-slate-700 text-white font-bold py-3.5 rounded-xl text-xs transition-colors outline-none"
            >
              Scan Next Card
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}

// ----------------------------------------------------
// 3. WHAT WOULD YOU DO? (HEALTH HEARTS DILEMMA SIMULATOR)
// ----------------------------------------------------
function ScenarioLab({ addPoints, showToast, setLabXP }) {
  const scenarios = [
    {
      title: "The Disoriented Roommate",
      situation: "Your roommate returns to the dorm late at night looking extremely disoriented, smelling of strange substances, and refuses to talk. What is the safest course of action?",
      options: [
        { text: "Ignore it. It is their personal business and confronting them might hurt the friendship.", correct: false, comment: "Neglecting the warning signs could put their health in serious danger." },
        { text: "File an anonymous report to campus support or request a counselor's advice.", correct: true, comment: "This secures professional help for them while shielding you from conflict." },
        { text: "Confront them aggressively and threaten to call security right then.", correct: false, comment: "Aggressive behavior might provoke a dangerous or hostile response." }
      ]
    },
    {
      title: "Senior Gathering Mandate",
      situation: "A senior student orders you to come to a private hostel room at midnight for a 'customary department introduction session'. What do you do?",
      options: [
        { text: "Go alone to avoid making the seniors angry.", correct: false, comment: "Entering private rooms at late hours increases safety risks significantly." },
        { text: "Refuse firmly, alert your student mentor or contact the anti-ragging helpline immediately.", correct: true, comment: "Helps you stay safe and ensures the campus cell tracks this activity." },
        { text: "Go, but carry a pocket knife for self-defense.", correct: false, comment: "Carrying weapons is dangerous and does not address the institutional issue." }
      ]
    }
  ];

  const [sIdx, setSIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [hearts, setHearts] = useState(3);

  const handleChoice = (optIdx) => {
    if (submitted || hearts <= 0) return;
    setSelectedOpt(optIdx);
  };

  const handleConfirm = () => {
    setSubmitted(true);
    const correct = scenarios[sIdx].options[selectedOpt].correct;
    if (correct) {
      addPoints(75);
      setLabXP(prev => prev + 75);
      showToast("Correct Choice! 🎯", "Earned +75 Safety Points!");
    } else {
      // Deduct heart
      setHearts(prev => Math.max(0, prev - 1));
      showToast("Incorrect Choice! 💔", "Lost 1 Life Heart.");
    }
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setSubmitted(false);
    setSIdx((sIdx + 1) % scenarios.length);
  };

  const handleResetHearts = () => {
    setHearts(3);
    setSelectedOpt(null);
    setSubmitted(false);
  };

  const currentS = scenarios[sIdx];

  // Failure state (0 hearts)
  if (hearts <= 0) {
    return (
      <div className="bg-slate-900 border-8 border-red-800 p-8 rounded-3xl text-center max-w-md mx-auto space-y-6 text-white shadow-2xl">
        <div className="p-4 bg-danger/10 text-danger rounded-full w-fit mx-auto animate-bounce">
          <ShieldAlert className="w-12 h-12" />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-red-500 uppercase tracking-wide">DILEMMA FAILED</h3>
          <p className="text-xs text-slate-400 mt-1.5">You made incorrect safety choices and lost all health hearts.</p>
        </div>

        <button
          onClick={handleResetHearts}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3.5 rounded-xl text-xs transition-all shadow-lg active:scale-95"
        >
          🔄 RETRY DILEMMAS (Reset Hearts)
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 rounded-3xl shadow-sm max-w-xl mx-auto space-y-6">
      
      {/* Station Title & Hearts Indicator */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-gold/15">
        <div className="flex items-center gap-1 bg-red-500/10 text-red-500 px-2.5 py-1 rounded-xl text-xs font-black">
          {Array.from({ length: 3 }).map((_, hIdx) => (
            <Heart 
              key={hIdx} 
              className={`w-4.5 h-4.5 ${hIdx < hearts ? 'fill-red-500 text-red-500' : 'text-slate-300 dark:text-slate-800'}`} 
            />
          ))}
        </div>
        <span className="text-xs bg-amber-500/10 text-amber-500 px-2.5 py-0.5 rounded-full font-extrabold">
          {currentS.title}
        </span>
      </div>

      {/* Illustrated Student Dialog Bubble */}
      <div className="flex items-start gap-4 bg-slate-50 dark:bg-[#100b06] p-4 rounded-2xl relative border border-slate-100 dark:border-gold/15">
        
        {/* Student Avatar */}
        <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 shrink-0 mt-1">
          <User className="w-6 h-6" />
        </div>

        {/* Dialog bubble */}
        <div className="space-y-1 relative">
          <div className="absolute top-4 -left-6 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-slate-50 dark:border-gold/10 border-b-8 border-b-transparent" />
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Student dilemma</span>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-semibold italic">
            "{currentS.situation}"
          </p>
        </div>

      </div>

      {/* Decision choice pathways */}
      <div className="space-y-3">
        {currentS.options.map((opt, oIdx) => {
          const isSelected = selectedOpt === oIdx;
          let style = "border-slate-200 dark:border-gold/15 bg-white dark:bg-slate-955 text-slate-705 dark:text-slate-300 hover:bg-slate-50";

          if (isSelected) {
            style = "border-amber-500 bg-amber-500/5 text-amber-600 dark:text-amber-400 font-bold";
          }
          if (submitted) {
            if (opt.correct) {
              style = "border-success bg-success/5 text-success font-bold";
            } else if (isSelected) {
              style = "border-danger bg-danger/5 text-danger font-bold";
            } else {
              style = "border-slate-100 dark:border-gold/10 opacity-50 text-slate-400 bg-white dark:bg-slate-955";
            }
          }

          return (
            <button
              key={oIdx}
              onClick={() => handleChoice(oIdx)}
              disabled={submitted}
              className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm leading-relaxed flex items-center justify-between outline-none transition-all ${style}`}
            >
              <span>{opt.text}</span>
              {submitted && opt.correct && <Check className="w-4 h-4 text-success shrink-0 ml-2" />}
              {submitted && isSelected && !opt.correct && <X className="w-4 h-4 text-danger shrink-0 ml-2" />}
            </button>
          );
        })}
      </div>

      {/* Outcome Comments */}
      {submitted && (
        <div className="bg-slate-50 dark:bg-[#100b06]/60 p-4 border border-slate-100 dark:border-gold/15 rounded-xl text-xs leading-normal text-slate-500 dark:text-slate-405 text-left">
          <p className="font-extrabold text-slate-750 dark:text-slate-200 mb-1 flex items-center gap-1">
            <Info className="w-4 h-4 text-amber-500" />
            <span>Choice Outcome Explanation</span>
          </p>
          <p className="mt-1 font-semibold text-slate-655 dark:text-slate-400">
            {currentS.options[selectedOpt].comment}
          </p>
        </div>
      )}

      {/* Action CTA triggers */}
      {!submitted ? (
        <button
          onClick={handleConfirm}
          disabled={selectedOpt === null}
          className={`w-full py-3.5 rounded-2xl text-xs font-bold transition-all ${
            selectedOpt === null
              ? 'bg-slate-100 dark:bg-slate-850 text-slate-400 cursor-not-allowed'
              : 'bg-amber-500 hover:bg-amber-600 text-white shadow-md shadow-amber-500/25'
          }`}
        >
          Confirm Choice Path
        </button>
      ) : (
        <button
          onClick={handleNext}
          className="w-full bg-slate-900 hover:bg-slate-850 dark:bg-[#1c140b] dark:hover:bg-slate-700 text-white font-bold py-3.5 rounded-xl text-xs transition-colors"
        >
          Next Scenario Case
        </button>
      )}

    </div>
  );
}
