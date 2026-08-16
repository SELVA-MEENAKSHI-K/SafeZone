import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  BookOpen, 
  HelpCircle, 
  Scale, 
  Play, 
  Globe, 
  ChevronRight, 
  Users, 
  Compass, 
  CheckCircle2, 
  Info,
  ShieldCheck
} from 'lucide-react';
import AwarenessJourney from '../components/AwarenessJourney';

export default function LearnWatch() {
  const { addPoints, showToast, speakText, t } = useApp();
  const [searchTopic, setSearchTopic] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All'); // All, Anti-Ragging, Anti-Drug, Rights
  
  // Track completed lessons locally
  const [completedLessons, setCompletedLessons] = useState(['ragging-def', 'ragging-types']);

  const antiRaggingTopics = [
    { id: 'ragging-def', title: "What is Ragging?", desc: "Understand the definition and legal margins of ragging.", time: "5 mins", category: "Anti-Ragging" },
    { id: 'ragging-types', title: "Types of Ragging", desc: "Identify psychological, physical, and verbal harassment.", time: "7 mins", category: "Anti-Ragging" },
    { id: 'ragging-signs', title: "Recognizing Ragging", desc: "Spot the indicators and warnings on campus.", time: "6 mins", category: "Anti-Ragging" },
    { id: 'ragging-effects', title: "Effects of Ragging", desc: "Study the physical and psychological toll on victims.", time: "10 mins", category: "Anti-Ragging" },
    { id: 'ragging-respond', title: "How to Respond", desc: "Learn secure, immediate actions you can execute safely.", time: "8 mins", category: "Anti-Ragging" },
    { id: 'ragging-rights', title: "Student Rights", desc: "Know the policies safeguarding your student life.", time: "5 mins", category: "Rights" },
    { id: 'ragging-resp', title: "Student Responsibilities", desc: "Understand your duty to reporting peers safely.", time: "4 mins", category: "Rights" },
  ];

  const antiDrugTopics = [
    { id: 'drug-understand', title: "Understanding Drugs", desc: "Educational facts on narcotics, classification, and chemical traps.", time: "6 mins", category: "Anti-Drug" },
    { id: 'drug-risks', title: "Risks & Consequences", desc: "Explore cognitive damage, health hazards, and legal issues.", time: "9 mins", category: "Anti-Drug" },
    { id: 'drug-signs', title: "Warning Signs", desc: "Identify physical indicators of addiction in peers.", time: "7 mins", category: "Anti-Drug" },
    { id: 'drug-pressure', title: "Handling Peer Pressure", desc: "Psychological tactics to withstand social pushes.", time: "5 mins", category: "Peer Pressure" },
    { id: 'drug-sayno', title: "How to Say No", desc: "Actionable verbal formulas and exit paths.", time: "5 mins", category: "Peer Pressure" },
    { id: 'drug-helpfriend', title: "Helping a Friend", desc: "Steps to counsel a peer and guide them to recovery.", time: "8 mins", category: "Anti-Drug" },
    { id: 'drug-myths', title: "Myths vs Facts", desc: "Deconstruct popular fallacies regarding campus use.", time: "6 mins", category: "Anti-Drug" }
  ];

  const safewatchVideos = [
    { id: 'vid-1', title: "Saying NO to Peer Pressure", category: "Peer Pressure", duration: "4:32", lang: "English", progress: 80, thumb: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&auto=format&fit=crop&q=60" },
    { id: 'vid-2', title: "Understanding Campus Ragging Laws", category: "Anti-Ragging", duration: "8:15", lang: "English", progress: 0, thumb: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=60" },
    { id: 'vid-3', title: "மன அழுத்தம் மற்றும் போதைப்பொருள்", category: "Anti-Drug", duration: "6:45", lang: "தமிழ்", progress: 100, thumb: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400&auto=format&fit=crop&q=60" },
    { id: 'vid-4', title: "Supporting a Friend in Danger", category: "Student Safety", duration: "5:20", lang: "English", progress: 30, thumb: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&auto=format&fit=crop&q=60" }
  ];

  const rightsSteps = [
    { title: "Student Rights", text: "You have a fundamental right to learn in a safe campus environment free of intimidation, bullying, or drugs.", active: true },
    { title: "Reporting Rights", text: "Your college anti-ragging cell is legally bound to protect your anonymous status and take actionable steps within 24 hours.", active: true },
    { title: "Responsibilities", text: "Report warning indicators. Averting your eyes when a classmate suffers makes you an accomplice. Stand tall.", active: true },
    { title: "What to Do When Unsafe", text: "Seek shelter in crowded areas, tap the SOS Danger button on SafeZone 360 immediately, or alert nearby faculty.", active: true },
    { title: "How to Seek Help", text: "Contact your assigned student mentor, security control room, or dial the toll-free national helpline directly.", active: true }
  ];

  const handleStartLesson = (lessonId, pointsReward = 50) => {
    if (completedLessons.includes(lessonId)) {
      showToast("Info", "Reviewing completed safety content.");
      return;
    }

    setCompletedLessons(prev => [...prev, lessonId]);
    addPoints(pointsReward);
    showToast("Lesson Completed! 🎉", `Earned +${pointsReward} Safety Points for completing the lesson!`);
  };

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
  };

  // Filter logic
  const matchSearch = (title, desc) => {
    const q = searchTopic.toLowerCase();
    return title.toLowerCase().includes(q) || desc.toLowerCase().includes(q);
  };

  const filterTopics = (list) => {
    return list.filter(item => {
      const matchFilter = selectedFilter === 'All' || 
                          item.category === selectedFilter || 
                          (selectedFilter === 'Anti-Ragging' && item.category === 'Rights') ||
                          (selectedFilter === 'Anti-Drug' && item.category === 'Peer Pressure');
      return matchFilter && matchSearch(item.title, item.desc);
    });
  };

  const filteredRagging = filterTopics(antiRaggingTopics);
  const filteredDrugs = filterTopics(antiDrugTopics);

  return (
    <div className="space-y-10 pb-12">

      {/* Cinematic Awareness Journey */}
      <AwarenessJourney />

      {/* Search & Intro */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {t('learnTitle')}
          </h2>
          <p className="text-slate-400 dark:text-slate-500 text-xs sm:text-sm mt-1">
            Build your safety credentials step by step. Search topics or filter content below.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t('learnSearch')}
            value={searchTopic}
            onChange={(e) => setSearchTopic(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-[#1c140b] border border-slate-200 dark:border-gold/15 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {['All', 'Anti-Ragging', 'Anti-Drug', 'Rights', 'Peer Pressure'].map((filter) => (
          <button
            key={filter}
            onClick={() => handleFilterChange(filter)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedFilter === filter
                ? 'bg-primary text-white shadow-md shadow-primary/20'
                : 'bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#241a0e]'
            }`}
          >
            {t(filter.toLowerCase()) || filter}
          </button>
        ))}
      </div>

      {/* Anti-Ragging Module */}
      {filteredRagging.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
              {t('antiRagging')} Module
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRagging.map((topic) => {
              const isCompleted = completedLessons.includes(topic.id);
              return (
                <div 
                  key={topic.id}
                  className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-5 rounded-2xl shadow-sm flex flex-col justify-between h-48 hover:shadow-md transition-shadow relative overflow-hidden"
                >
                  {isCompleted && (
                    <div className="absolute top-3 right-3 text-success">
                      <CheckCircle2 className="w-5 h-5 fill-success/10" />
                    </div>
                  )}
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">
                      {topic.time} • {topic.category}
                    </span>
                    <h4 className="text-sm font-extrabold text-slate-800 dark:text-white mt-1 mb-2">
                      {topic.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed truncate-2-lines">
                      {topic.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => handleStartLesson(topic.id)}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                      isCompleted
                        ? 'bg-slate-100 dark:bg-[#1c140b] text-slate-500'
                        : 'bg-primary/5 hover:bg-primary text-primary hover:text-white'
                    }`}
                  >
                    {isCompleted ? "Reviewed" : "Start Lesson"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Anti-Drug Module */}
      {filteredDrugs.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-secondary" />
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
              {t('antiDrug')} Module
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDrugs.map((topic) => {
              const isCompleted = completedLessons.includes(topic.id);
              return (
                <div 
                  key={topic.id}
                  className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-5 rounded-2xl shadow-sm flex flex-col justify-between h-48 hover:shadow-md transition-shadow relative overflow-hidden"
                >
                  {isCompleted && (
                    <div className="absolute top-3 right-3 text-success">
                      <CheckCircle2 className="w-5 h-5 fill-success/10" />
                    </div>
                  )}
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">
                      {topic.time} • {topic.category}
                    </span>
                    <h4 className="text-sm font-extrabold text-slate-800 dark:text-white mt-1 mb-2">
                      {topic.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed truncate-2-lines">
                      {topic.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => handleStartLesson(topic.id)}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                      isCompleted
                        ? 'bg-slate-100 dark:bg-[#1c140b] text-slate-500'
                        : 'bg-secondary/10 hover:bg-secondary text-secondary hover:text-white'
                    }`}
                  >
                    {isCompleted ? "Reviewed" : "Start Lesson"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Know Your Rights Timeline Stepper */}
      <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
            Know Your Rights — Protection Roadmap
          </h3>
        </div>
        
        {/* Timeline Stepper */}
        <div className="relative border-l border-slate-200 dark:border-gold/15 ml-3 pl-6 space-y-6 py-2">
          {rightsSteps.map((step, idx) => (
            <div key={idx} className="relative group">
              {/* Dot */}
              <div className="absolute -left-[31px] top-1 bg-amber-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-4 border-white dark:border-darkbg-card group-hover:scale-110 transition-transform">
                {idx + 1}
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-slate-800 dark:text-white">
                  {step.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SafeWatch Videos */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Play className="w-5 h-5 text-red-500 fill-red-500/10" />
            <div>
              <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
                🎬 SafeWatch
              </h3>
              <p className="text-slate-400 dark:text-slate-500 text-[11px]">
                Watch. Learn. Protect yourself and others.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 border border-slate-200 dark:border-gold/15 rounded-xl px-2.5 py-1 text-slate-500 text-[10px] font-bold bg-white dark:bg-darkbg-card">
            <Globe className="w-3.5 h-3.5" />
            <span>EN / TA Available</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {safewatchVideos.map((video) => (
            <div 
              key={video.id} 
              className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-2xl overflow-hidden shadow-sm flex flex-col group"
            >
              {/* Image Thumbnail wrapper */}
              <div className="relative aspect-video overflow-hidden bg-slate-900 flex items-center justify-center">
                <img 
                  src={video.thumb} 
                  alt={video.title} 
                  className="object-cover w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-300"
                />
                {/* Play Button Overlay */}
                <button 
                  onClick={() => {
                    showToast("SafeWatch Player", `Streaming safety video: ${video.title}`);
                    handleStartLesson(video.id, 25); // smaller reward for video completion
                  }}
                  className="absolute p-3 bg-white/95 rounded-full text-primary hover:scale-110 active:scale-95 shadow-lg transition-transform flex items-center justify-center"
                >
                  <Play className="w-5 h-5 fill-primary" />
                </button>
                <span className="absolute bottom-2 right-2 bg-black/60 text-white font-bold text-[9px] px-1.5 py-0.5 rounded">
                  {video.duration}
                </span>
                <span className="absolute top-2 left-2 bg-slate-900/60 backdrop-blur text-white text-[9px] font-bold px-2 py-0.5 rounded">
                  {video.lang}
                </span>
              </div>

              {/* Details */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-bold text-primary dark:text-primary-light uppercase tracking-wide">
                    {video.category}
                  </span>
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-white mt-1 leading-normal">
                    {video.title}
                  </h4>
                </div>

                {/* Progress bar */}
                {video.progress > 0 && (
                  <div className="mt-4 space-y-1">
                    <div className="flex justify-between text-[8px] font-semibold text-slate-400">
                      <span>Watched</span>
                      <span>{video.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-[#1c140b] h-1 rounded-full overflow-hidden">
                      <div className="bg-success h-full rounded-full" style={{ width: `${video.progress}%` }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
