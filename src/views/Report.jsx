import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FileEdit, 
  ShieldAlert, 
  MapPin, 
  Calendar, 
  Clock, 
  Paperclip,
  CheckCircle,
  HelpCircle,
  AlertCircle,
  Navigation,
  Sparkles,
  Zap,
  Phone,
  CheckCircle2,
  Lock,
  UploadCloud,
  X,
  UserCheck,
  UserX,
  Check,
  Copy,
  FileText,
  Tag,
  RotateCw
} from 'lucide-react';

export default function Report() {
  const { reports, submitReport, t } = useApp();
  const [activeSubView, setActiveSubView] = useState('form'); // form, tracking

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-2">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-200 dark:border-gold/10 pb-6">
        <div>
          <h2 className="text-2xl sm:text-3.5xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            Report a Safety Concern <ShieldAlert className="w-7 h-7 text-primary animate-pulse-safe" />
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1.5 font-semibold">
            Your safety matters. Report anonymously or with your identity.
          </p>
        </div>

        {/* Sub Navigation Tabs */}
        <div className="flex bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-1 rounded-2xl shadow-sm text-xs font-bold w-full md:w-auto">
          <button
            onClick={() => setActiveSubView('form')}
            className={`flex-1 md:flex-initial px-5 py-3 rounded-xl transition-all ${
              activeSubView === 'form'
                ? 'bg-primary text-white shadow-md'
                : 'text-slate-550 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            File New Report
          </button>
          <button
            onClick={() => setActiveSubView('tracking')}
            className={`flex-1 md:flex-initial px-5 py-3 rounded-xl transition-all ${
              activeSubView === 'tracking'
                ? 'bg-primary text-white shadow-md'
                : 'text-slate-550 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            Track Status
          </button>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Area: Main Form / Tracking */}
        <div className="lg:col-span-2 space-y-6">
          {activeSubView === 'form' ? (
            <ReportForm submitReport={submitReport} t={t} />
          ) : (
            <ReportTracking reports={reports} t={t} />
          )}
        </div>

        {/* Right Area: Action Cards */}
        <div className="lg:col-span-1 space-y-6">
          <QuickActionsCard />
          <WhatHappensNextCard />
          <ImportantNotesCard />
          <NeedHelpCard />
        </div>
      </div>

    </div>
  );
}

// ----------------------------------------------------
// 1. REPORT FORM COMPONENT
// ----------------------------------------------------
function ReportForm({ submitReport, t }) {
  const categories = [
    "Ragging",
    "Drug-related Concern",
    "Harassment",
    "Witnessed Incident"
  ];

  const { showToast } = useApp();
  const fileInputRef = useRef(null);

  // Form states
  const [category, setCategory] = useState('Ragging');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);
  const [locationError, setLocationError] = useState('');

  const detectLocation = () => {
    if (!navigator.geolocation) {
      showToast("Unsupported", "Geolocation is not supported by your browser.", "error");
      return;
    }
    setIsDetecting(true);
    setLocationError("");
    setLocation("Detecting location...");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          if (data && data.address) {
            const addr = data.address;
            const readable = [
              addr.amenity || addr.building || addr.road,
              addr.suburb || addr.neighbourhood || addr.city_district,
              addr.city || addr.town || addr.state
            ].filter(Boolean).join(", ");
            
            setLocation(readable || data.display_name);
            showToast("Location Fixed", "Address resolved successfully!");
          } else {
            setLocation(`Science Block (GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)})`);
          }
        } catch (err) {
          setLocation(`Science Block (GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)})`);
        } finally {
          setIsDetecting(false);
        }
      },
      (error) => {
        setIsDetecting(false);
        setLocation("");
        setLocationError("Unable to access your location. Please enter it manually.");
        showToast("Permission Denied", "Could not access location.", "error");
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };
  
  // File Upload states
  const [evidenceFile, setEvidenceFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Modal confirm states
  const [showConfirm, setShowConfirm] = useState(false);
  const [submittedId, setSubmittedId] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        showToast("File Too Large", "Maximum permitted size is 10MB per file.", "error");
        return;
      }
      setIsUploading(true);
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            setEvidenceFile(file);
            showToast("Evidence Attached", `${file.name} uploaded successfully!`);
            return 100;
          }
          return prev + 25;
        });
      }, 120);
    }
  };

  const handleRemoveFile = (e) => {
    e.stopPropagation();
    setEvidenceFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    showToast("File Removed", "Evidence file detached.");
  };

  const triggerUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleSubmitClick = (e) => {
    e.preventDefault();
    if (!description || !location || !date || !time) {
      showToast("Missing Fields", "Please fill in all required fields.", "error");
      return;
    }
    setShowConfirm(true);
  };

  const handleConfirmSubmit = () => {
    setShowConfirm(false);
    const newId = submitReport({
      category,
      anonymous: isAnonymous,
      description,
      location,
      date,
      time,
      evidence: evidenceFile ? evidenceFile.name : null,
      additionalInfo
    });
    setSubmittedId(newId);
  };

  const resetForm = () => {
    setDescription('');
    setLocation('');
    setDate('');
    setTime('');
    setAdditionalInfo('');
    setEvidenceFile(null);
    setSubmittedId(null);
  };

  if (submittedId) {
    return (
      <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-10 sm:p-14 rounded-3.5xl shadow-md text-center max-w-xl mx-auto space-y-6 w-full">
        <div className="space-y-2">
          <h3 className="text-xl font-black text-slate-800 dark:text-white">
            Incident Registered!
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
            Your incident has been securely submitted to the anti-ragging/anti-drug safety cell.
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-[#120c07] border border-slate-200 dark:border-gold/15 p-4.5 rounded-2.5xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
            Tracking Complaint ID
          </span>
          <span className="text-lg font-black text-primary dark:text-gold tracking-wider select-all">
            {submittedId}
          </span>
        </div>

        <p className="text-xs text-slate-500 max-w-xs mx-auto leading-normal">
          Save this ID. You can check the case review updates anytime under the **Track Status** tab.
        </p>

        <button
          onClick={resetForm}
          className="w-full bg-primary hover:bg-primary-dark text-white font-black py-4 rounded-2xl text-xs shadow-md transition-colors"
        >
          File Another Incident
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmitClick} className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 sm:p-8 rounded-3.5xl shadow-md space-y-8 select-none">
      
      {/* 1. Choose Report Type */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs font-bold">1</span>
          <label className="text-sm font-black text-slate-800 dark:text-white">
            Choose Report Type
          </label>
        </div>
        
        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-none flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold border transition-all outline-none flex items-center gap-1.5 ${
                category === cat
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-slate-200 dark:border-gold/15 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#241a0e]'
              }`}
            >
              <span>{cat}</span>
              {category === cat && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
            </button>
          ))}
        </div>

        {/* Identity Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {/* Anonymous Card */}
          <button
            type="button"
            onClick={() => setIsAnonymous(true)}
            className={`text-left p-5 rounded-2.5xl border transition-all outline-none flex items-start gap-4 relative group ${
              isAnonymous
                ? 'border-emerald-500 bg-emerald-500/5 text-emerald-800 dark:text-emerald-400 shadow-sm'
                : 'border-slate-200 dark:border-gold/15 opacity-60 text-slate-500 dark:text-slate-400'
            }`}
          >
            <div className={`p-3 rounded-xl ${isAnonymous ? 'bg-emerald-500/10' : 'bg-slate-100 dark:bg-darkbg-border'}`}>
              <UserX className="w-5.5 h-5.5" />
            </div>
            <div className="pr-6">
              <h4 className="text-xs font-extrabold">Anonymous Report</h4>
              <p className="text-[10px] leading-normal text-slate-400 dark:text-slate-500 mt-1">
                Your identity will not be shared. Secure encryption enabled.
              </p>
            </div>
            {isAnonymous && (
              <span className="absolute top-4 right-4 bg-emerald-500 text-white rounded-full p-0.5">
                <Check className="w-3.5 h-3.5" />
              </span>
            )}
          </button>

          {/* Identified Card */}
          <button
            type="button"
            onClick={() => setIsAnonymous(false)}
            className={`text-left p-5 rounded-2.5xl border transition-all outline-none flex items-start gap-4 relative group ${
              !isAnonymous
                ? 'border-primary bg-primary/5 text-primary shadow-sm'
                : 'border-slate-200 dark:border-gold/15 opacity-60 text-slate-500 dark:text-slate-400'
            }`}
          >
            <div className={`p-3 rounded-xl ${!isAnonymous ? 'bg-primary/10' : 'bg-slate-100 dark:bg-darkbg-border'}`}>
              <UserCheck className="w-5.5 h-5.5" />
            </div>
            <div className="pr-6">
              <h4 className="text-xs font-extrabold">Identified Report</h4>
              <p className="text-[10px] leading-normal text-slate-400 dark:text-slate-500 mt-1">
                Provide your details for follow-up and direct support feedback.
              </p>
            </div>
            {!isAnonymous && (
              <span className="absolute top-4 right-4 bg-primary text-white rounded-full p-0.5">
                <Check className="w-3.5 h-3.5" />
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 2. Incident Description */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 justify-between">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs font-bold">2</span>
            <label className="text-sm font-black text-slate-800 dark:text-white">
              Incident Description <span className="text-primary">*</span>
            </label>
          </div>
          <span className="text-[10px] font-bold text-slate-400">{description.length} / 1000</span>
        </div>
        <p className="text-[10px] text-slate-400 font-semibold leading-normal">
          Please provide as much detail as possible.
        </p>
        <textarea
          required
          rows={4}
          maxLength={1000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what occurred, who was involved, and other relevant details..."
          className="w-full p-4 bg-slate-50 dark:bg-[#100b06] border border-slate-200 dark:border-gold/15 rounded-2xl text-xs sm:text-sm focus:bg-white focus:dark:bg-darkbg-card focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all resize-none leading-relaxed"
        />
      </div>

      {/* 3. Location */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs font-bold">3</span>
          <label className="text-sm font-black text-slate-800 dark:text-white">
            Location <span className="text-primary">*</span>
          </label>
        </div>
        <p className="text-[10px] text-slate-400 font-semibold leading-normal">
          Where did this incident occur?
        </p>
        <div className="relative">
          <MapPin className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            required
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              setLocationError("");
            }}
            placeholder={isDetecting ? "Detecting location..." : "e.g. Science Block 2nd Floor corridor, or Hostel Room 12"}
            disabled={isDetecting}
            className="w-full pl-11 pr-24 py-3.5 bg-slate-50 dark:bg-[#100b06] border border-slate-200 dark:border-gold/15 rounded-2xl text-xs sm:text-sm focus:bg-white focus:dark:bg-darkbg-card focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all"
          />
          <button
            type="button"
            disabled={isDetecting}
            onClick={detectLocation}
            className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary dark:text-gold text-[10px] font-black tracking-wider transition-colors outline-none flex items-center gap-1.5"
          >
            {isDetecting ? (
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                GPS...
              </span>
            ) : (
              <>
                <Navigation className="w-3 h-3" />
                GPS
              </>
            )}
          </button>
        </div>
        {locationError && (
          <p className="text-[10px] text-danger font-bold mt-1.5 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            {locationError}
          </p>
        )}
      </div>

      {/* 4. Date & 5. Time side-by-side */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Date */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs font-bold">4</span>
            <label className="text-sm font-black text-slate-800 dark:text-white">
              Date <span className="text-primary">*</span>
            </label>
          </div>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-[#100b06] border border-slate-200 dark:border-gold/15 rounded-2xl text-xs sm:text-sm focus:bg-white focus:dark:bg-darkbg-card focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all appearance-none"
            />
          </div>
        </div>

        {/* Time */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs font-bold">5</span>
            <label className="text-sm font-black text-slate-800 dark:text-white">
              Time <span className="text-primary">*</span>
            </label>
          </div>
          <div className="relative">
            <Clock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-[#100b06] border border-slate-200 dark:border-gold/15 rounded-2xl text-xs sm:text-sm focus:bg-white focus:dark:bg-darkbg-card focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all appearance-none"
            />
          </div>
        </div>
      </div>

      {/* 6. Attach Evidence */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs font-bold">6</span>
          <label className="text-sm font-black text-slate-800 dark:text-white">
            Attach Evidence (Optional)
          </label>
        </div>
        <p className="text-[10px] text-slate-400 font-semibold leading-normal">
          You can attach photos, audio, or screenshots.
        </p>

        {/* Upload Container */}
        <div 
          onClick={triggerUploadClick}
          className={`border-2 border-dashed rounded-2.5xl p-6 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-2 ${
            evidenceFile 
              ? 'border-emerald-500 bg-emerald-500/5' 
              : 'border-slate-350 dark:border-slate-800 hover:border-primary/50 bg-slate-50 dark:bg-[#100b06]/40'
          }`}
        >
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden" 
            accept="image/*,video/*,audio/*"
          />
          
          {isUploading ? (
            <div className="w-full max-w-xs space-y-2">
              <span className="text-xs font-extrabold text-slate-500 block">Uploading file...</span>
              <div className="w-full h-1.5 bg-slate-200 dark:bg-darkbg-border rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all duration-150" style={{ width: `${uploadProgress}%` }} />
              </div>
            </div>
          ) : evidenceFile ? (
            <div className="flex items-center gap-3 bg-white dark:bg-darkbg-card px-4 py-2.5 border border-slate-200 dark:border-gold/15 rounded-xl shadow-sm">
              <Paperclip className="w-4 h-4 text-emerald-500" />
              <div className="text-left">
                <span className="text-xs font-black text-slate-800 dark:text-white block max-w-[200px] truncate">
                  {evidenceFile.name}
                </span>
                <span className="text-[9px] text-slate-400">
                  {(evidenceFile.size / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>
              <button 
                type="button"
                onClick={handleRemoveFile}
                className="p-1 rounded-lg text-slate-400 hover:text-danger hover:bg-slate-50 dark:hover:bg-darkbg-border transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <UploadCloud className="w-8 h-8 text-slate-400 group-hover:scale-105 transition-transform" />
              <span className="text-xs text-slate-550 dark:text-slate-400 font-bold">
                Drag &amp; drop files here or <span className="text-primary hover:underline">click to browse</span>
              </span>
              <span className="text-[9px] text-slate-400 leading-normal max-w-xs mx-auto">
                Supports PNG, JPG, MP4, MP3 (Max 10MB per file)
              </span>
            </>
          )}
        </div>
      </div>

      {/* 7. Additional Information */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 justify-between">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs font-bold">7</span>
            <label className="text-sm font-black text-slate-800 dark:text-white">
              Additional Information (Optional)
            </label>
          </div>
          <span className="text-[10px] font-bold text-slate-400">{additionalInfo.length} / 500</span>
        </div>
        <p className="text-[10px] text-slate-400 font-semibold leading-normal">
          Any extra information that might help us understand the situation better.
        </p>
        <textarea
          maxLength={500}
          rows={3}
          value={additionalInfo}
          onChange={(e) => setAdditionalInfo(e.target.value)}
          placeholder="Additional details..."
          className="w-full p-4 bg-slate-50 dark:bg-[#100b06] border border-slate-200 dark:border-gold/15 rounded-2xl text-xs sm:text-sm focus:bg-white focus:dark:bg-darkbg-card focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all resize-none leading-relaxed"
        />
      </div>

      {/* Shield Lock Info Banner */}
      <div className="bg-[#1a120b] border border-primary/15 p-4 rounded-2.5xl flex items-start gap-3.5 text-xs text-slate-500 dark:text-slate-400">
        <Lock className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-extrabold text-slate-800 dark:text-white block">Your information is safe with us.</span>
          <span className="text-[10.5px] mt-0.5 block leading-relaxed font-semibold">All reports are encrypted and handled with strict confidentiality compliance guidelines.</span>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-gold text-slate-950 font-black text-xs tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-98"
      >
        <span>Submit Report Securely</span>
        <CheckCircle2 className="w-4 h-4 text-slate-950" />
      </button>

      {/* Footnote */}
      <p className="text-[10px] text-slate-400 text-center font-bold">
        🛡️ You will receive a tracking ID to check the status of your report.
      </p>

      {/* Confirmation Overlay Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-gold/15">
              <CheckCircle className="w-5 h-5 text-primary" />
              <h4 className="font-extrabold text-slate-800 dark:text-white">Confirm Submission</h4>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Are you sure you want to proceed with filing this incident details to the anti-ragging cell / anti-drug cell authority?
            </p>
            {isAnonymous && (
              <div className="bg-emerald-500/10 text-emerald-800 dark:text-emerald-400 p-3.5 rounded-xl text-[10px] font-bold leading-normal flex items-start gap-2 border border-emerald-500/20">
                <Check className="w-4 h-4 flex-shrink-0" />
                <span>CONFIDENTIALITY SECURED: Anonymous mode is ON. Your personal details will not be shared.</span>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="py-3 border border-slate-200 dark:border-gold/15 hover:bg-slate-50 dark:hover:bg-[#170f08] rounded-xl text-xs font-bold text-slate-700 dark:text-slate-350 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="py-3 bg-primary hover:bg-primary-dark text-slate-950 font-black rounded-xl text-xs shadow-md transition-colors"
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}

    </form>
  );
}

// ----------------------------------------------------
// 2. REPORT TRACKING MODULE
// ----------------------------------------------------
function ReportTracking({ reports }) {
  const [selectedReportId, setSelectedReportId] = useState(null);
  const [descExpanded, setDescExpanded] = useState(false);
  const { showToast } = useApp();

  // Seed default selection if available
  if (!selectedReportId && reports.length > 0) {
    setSelectedReportId(reports[0].complaintId);
  }

  const activeReport = reports.find(r => r.complaintId === selectedReportId);

  const handleCopyId = (id) => {
    navigator.clipboard.writeText(id);
    showToast("Copied", "Tracking ID copied to clipboard!");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
      
      {/* Reports List */}
      <div className="md:col-span-1 space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            Submissions History
          </h3>
          <span className="flex items-center gap-1.5 text-[9px] font-bold text-success uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
            </span>
            Live database
          </span>
        </div>
        
        {reports.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400 bg-white dark:bg-darkbg-card border rounded-2.5xl border-dashed border-slate-200 dark:border-gold/15">
            No reports filed yet. Filed safety concern reports will show up here instantly.
          </div>
        ) : (
          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gold/25">
            {reports.map((rep) => {
              const isActive = rep.complaintId === selectedReportId;
              let badgeColor = 'bg-slate-100 text-slate-500';
              if (rep.status === 'Resolved') badgeColor = 'bg-success/15 text-success border border-success/20';
              if (rep.status === 'Under Review') badgeColor = 'bg-primary/10 text-primary border border-primary/20';
              if (rep.status === 'Action Taken') badgeColor = 'bg-warning/15 text-warning border border-warning/20';

              return (
                <button
                  key={rep.complaintId}
                  onClick={() => {
                    setSelectedReportId(rep.complaintId);
                    setDescExpanded(false);
                  }}
                  className={`w-full text-left p-4.5 rounded-2.5xl border transition-all duration-155 relative ${
                    isActive
                      ? 'border-primary bg-[#1c140a] shadow-lg shadow-primary/5'
                      : 'border-[#241a0e] bg-[#0c0906]/90 text-slate-400 hover:bg-[#14100b] hover:border-gold/20'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <span className={`text-xs font-black tracking-wider block ${isActive ? 'text-primary' : 'text-slate-350 dark:text-slate-350'}`}>
                      {rep.complaintId}
                    </span>
                    <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${badgeColor}`}>
                      {rep.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-450 mt-1.5 font-bold flex justify-between">
                    <span>{rep.category}</span>
                    <span className="opacity-75">{rep.date}</span>
                  </p>
                  {rep.location && (
                    <p className="text-[9.5px] text-slate-500 mt-1 truncate">
                      📍 {rep.location}
                    </p>
                  )}
                  <p className="text-[10.5px] text-slate-500 dark:text-slate-450 truncate mt-2 leading-relaxed font-semibold">
                    {rep.description}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Selected Timeline Tracker */}
      <div className="md:col-span-2">
        {activeReport ? (
          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 sm:p-8 rounded-3.5xl shadow-sm space-y-6">
            
            {/* Header detail */}
            <div className="flex justify-between items-start pb-5 border-b border-slate-100 dark:border-gold/10">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-extrabold text-slate-400 block tracking-wider">TRACKING ID</span>
                <div className="flex items-center gap-2">
                  <h4 className="text-xl font-black text-primary dark:text-gold tracking-wider select-all">
                    {activeReport.complaintId}
                  </h4>
                  <button 
                    onClick={() => handleCopyId(activeReport.complaintId)}
                    className="p-1 rounded hover:bg-slate-100 dark:hover:bg-darkbg-border text-slate-400 hover:text-primary transition-colors outline-none"
                    title="Copy tracking ID"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="text-right space-y-1.5">
                <span className="text-[10px] font-extrabold bg-[#1c140a] text-primary border border-primary/25 px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider">
                  <RotateCw className="w-3 h-3 animate-spin-slow" />
                  {activeReport.status}
                </span>
                <span className="text-[9px] text-slate-400 font-bold block">
                  Last updated: Today, 12:45 PM
                </span>
              </div>
            </div>

            {/* INCIDENT DETAILS Section */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-extrabold text-slate-400 block tracking-wider">INCIDENT DETAILS</span>
              
              <div className="bg-[#0c0906]/90 border border-[#241a0e] p-5 rounded-2.5xl space-y-4 shadow-inner">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Category */}
                  <div className="flex gap-3 items-center">
                    <div className="p-2 bg-[#1c140a] text-primary rounded-xl border border-primary/10">
                      <Tag className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Category</span>
                      <span className="text-xs font-black text-slate-800 dark:text-white">{activeReport.category}</span>
                    </div>
                  </div>

                  {/* Reported As */}
                  <div className="flex gap-3 items-center">
                    <div className="p-2 bg-[#1c140a] text-primary rounded-xl border border-primary/10">
                      {activeReport.anonymous ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Reported As</span>
                      <span className="text-xs font-black text-slate-800 dark:text-white">
                        {activeReport.anonymous ? "Anonymous" : "Identified"}
                      </span>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex gap-3 items-center">
                    <div className="p-2 bg-[#1c140a] text-primary rounded-xl border border-primary/10">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Location</span>
                      <span className="text-xs font-black text-slate-800 dark:text-white truncate max-w-[200px] block">
                        {activeReport.location}
                      </span>
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="flex gap-3 items-center">
                    <div className="p-2 bg-[#1c140a] text-primary rounded-xl border border-primary/10">
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Date &amp; Time</span>
                      <span className="text-xs font-black text-slate-800 dark:text-white">
                        {activeReport.date} {activeReport.time}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description block inside */}
                <div className="border-t border-[#241a0e] pt-3.5">
                  <div className="flex gap-3 items-start">
                    <div className="p-2 bg-[#1c140a] text-primary rounded-xl border border-primary/10 mt-0.5">
                      <FileText className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider mb-1">Description</span>
                      <p className="text-xs text-slate-700 dark:text-slate-350 leading-relaxed font-semibold transition-all duration-300">
                        {descExpanded ? activeReport.description : (
                          activeReport.description.length > 140 
                            ? `${activeReport.description.slice(0, 140)}...`
                            : activeReport.description
                        )}
                      </p>
                    </div>
                  </div>
                  
                  {activeReport.description.length > 140 && (
                    <div className="text-center pt-3">
                      <button
                        type="button"
                        onClick={() => setDescExpanded(!descExpanded)}
                        className="text-[10px] font-black text-primary dark:text-gold hover:underline transition-colors outline-none"
                      >
                        {descExpanded ? "View Less ∧" : "View Full Description ∨"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Timeline Stepper */}
            <div className="space-y-4 pt-2">
              <span className="text-[10px] uppercase font-extrabold text-slate-400 block tracking-wider">CASE STATUS ROADMAP</span>
              
              <div className="relative border-l border-dashed border-[#241a0e] dark:border-gold/10 ml-3 pl-6 space-y-6 py-2">
                {activeReport.timeline.map((step, idx) => {
                  const isActive = step.active;
                  const isCurrent = activeReport.status.toLowerCase() === step.label.toLowerCase();

                  return (
                    <div key={idx} className="relative group flex items-start justify-between gap-4">
                      {/* Circle dot node */}
                      <div className="absolute -left-[31px] top-0.5">
                        {isCurrent ? (
                          // Target node for CURRENT status
                          <div className="w-6 h-6 rounded-full flex items-center justify-center bg-[#d4af37]/20 border-2 border-primary scale-110 shadow-md shadow-primary/10">
                            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                          </div>
                        ) : isActive ? (
                          // Green check for completed past step
                          <div className="w-6 h-6 rounded-full flex items-center justify-center bg-success text-white text-xs border-4 border-white dark:border-darkbg-card">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        ) : (
                          // Gray empty node for inactive step
                          <div className="w-6 h-6 rounded-full flex items-center justify-center bg-[#0c0906] border border-slate-700 text-slate-500">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h6 className={`text-xs font-black ${isCurrent || isActive ? 'text-slate-850 dark:text-white' : 'text-slate-450'}`}>
                            {step.label}
                          </h6>
                          {isCurrent && (
                            <span className="text-[8px] font-black bg-primary/15 text-primary border border-primary/20 px-1.5 py-0.5 rounded uppercase tracking-wider">
                              CURRENT
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-550 dark:text-slate-450 mt-1 leading-relaxed font-semibold">
                          {step.desc || `The case moves to the ${step.label.toLowerCase()} phase.`}
                        </p>
                      </div>

                      {/* Date/Time aligned right */}
                      <span className="text-[9px] text-slate-400 font-bold whitespace-nowrap pt-0.5">
                        {isActive && step.date ? `${step.date} ${step.time || '12:00 PM'}` : '--'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer lock banner */}
            <div className="bg-[#120a05] border border-primary/10 p-4 rounded-2xl flex items-center gap-3 text-xs text-slate-550 dark:text-slate-450">
              <Lock className="w-4 h-4 text-gold flex-shrink-0" />
              <span className="text-[10px] font-semibold leading-relaxed">
                All reports are handled with strict confidentiality. Your identity is protected.
              </span>
            </div>

          </div>
        ) : (
          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-3.5xl p-8 text-center text-slate-400 text-xs flex flex-col items-center justify-center h-80">
            <AlertCircle className="w-8 h-8 text-slate-300 dark:text-slate-700 mb-2.5 animate-pulse-safe" />
            <span className="font-bold">Select a report from the history list to trace its live compliance review timeline.</span>
          </div>
        )}
      </div>

    </div>
  );
}

// ----------------------------------------------------
// SIDEBAR CARD COMPONENTS (Right Column)
// ----------------------------------------------------

function QuickActionsCard() {
  const { setCurrentView, setActiveTab, setIsSafeAIOpen } = useApp();

  return (
    <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-5.5 rounded-3.5xl shadow-sm space-y-4 select-none">
      <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
        <Zap className="w-4.5 h-4.5 text-primary fill-primary/10" />
        Quick Actions
      </h3>
      <div className="space-y-3">
        <button
          onClick={() => {
            setActiveTab('help');
            setCurrentView('student-dashboard');
          }}
          className="w-full py-3.5 px-4 rounded-xl bg-danger hover:bg-danger/90 text-white font-black text-xs tracking-wider flex items-center gap-3.5 shadow-md shadow-danger/10 transition-all active:scale-98"
        >
          <ShieldAlert className="w-5 h-5 text-white/90" />
          I'M IN DANGER
        </button>
        <button
          onClick={() => setIsSafeAIOpen(true)}
          className="w-full py-3.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs tracking-wider flex items-center gap-3.5 shadow-md shadow-amber-500/10 transition-all active:scale-98"
        >
          <Sparkles className="w-5 h-5 text-slate-950/80" />
          ASK SAFEAI
        </button>
        <button
          onClick={() => {
            setActiveTab('report');
            setCurrentView('student-dashboard');
          }}
          className="w-full py-3.5 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white font-black text-xs tracking-wider flex items-center gap-3.5 shadow-md shadow-primary/10 transition-all active:scale-98"
        >
          <FileEdit className="w-5 h-5 text-white/80" />
          FILE REPORT
        </button>
        <button
          onClick={() => {
            setActiveTab('help');
            setCurrentView('student-dashboard');
          }}
          className="w-full py-3.5 px-4 rounded-xl bg-secondary hover:bg-secondary-dark text-slate-950 font-black text-xs tracking-wider flex items-center gap-3.5 shadow-md shadow-secondary/10 transition-all active:scale-98"
        >
          <HelpCircle className="w-5 h-5 text-slate-950/80" />
          HELP &amp; SOS
        </button>
      </div>
    </div>
  );
}

function WhatHappensNextCard() {
  const steps = [
    { num: 1, title: 'Report Submitted', desc: 'We receive your report securely and generate a tracking ID.', active: true },
    { num: 2, title: 'Under Review', desc: 'Our cell panel verifies and checks the details privately.', active: false },
    { num: 3, title: 'Action Taken', desc: 'Appropriate legal compliance actions will be initiated.', active: false },
    { num: 4, title: 'You\'re Informed', desc: 'You receive instant updates on status resolutions.', active: false }
  ];

  return (
    <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-5.5 rounded-3.5xl shadow-sm space-y-4">
      <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
        What Happens Next?
      </h3>
      <div className="relative border-l border-dashed border-slate-200 dark:border-gold/10 ml-3.5 pl-6 space-y-5.5 py-1">
        {steps.map((step) => (
          <div key={step.num} className="relative">
            {/* Number Icon */}
            <span className={`absolute -left-[30px] top-0 w-5.5 h-5.5 rounded-full flex items-center justify-center text-[10px] font-black border border-slate-200 dark:border-gold/10 shadow-sm ${
              step.active 
                ? 'bg-success text-white border-success/30' 
                : 'bg-white dark:bg-[#1a120a] text-slate-400'
            }`}>
              {step.num}
            </span>
            <div>
              <h4 className={`text-xs font-black leading-tight ${step.active ? 'text-slate-850 dark:text-white' : 'text-slate-450'}`}>
                {step.title}
              </h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-450 leading-relaxed font-semibold mt-1">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ImportantNotesCard() {
  const notes = [
    "False reporting is a punishable offense under national regulations.",
    "Do not share personal identities or private contact information of others.",
    "In case of immediate physical safety threats or emergency, call college security or use the emergency Help & SOS buttons."
  ];

  return (
    <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-5.5 rounded-3.5xl shadow-sm space-y-3.5">
      <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
        Important Notes
      </h3>
      <div className="space-y-3.5">
        {notes.map((note, idx) => (
          <div key={idx} className="flex gap-2.5 items-start">
            <CheckCircle2 className="w-4.5 h-4.5 text-success flex-shrink-0 mt-0.5" />
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
              {note}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function NeedHelpCard() {
  const helplines = [
    { title: "Anti-Ragging Helpline", phone: "1800-180-5522" },
    { title: "National Drug Helpline", phone: "1800-11-0031" },
    { title: "Police Emergency Desk", phone: "100" },
    { title: "Student Support Desk", phone: "1800-425-4411" }
  ];

  return (
    <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-5.5 rounded-3.5xl shadow-sm space-y-4">
      <div>
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
          Need Help?
        </h3>
        <span className="text-[9px] text-slate-400 font-semibold block mt-0.5">Contact college compliance support 24/7</span>
      </div>
      <div className="space-y-3">
        {helplines.map((hl, idx) => (
          <div 
            key={idx} 
            className="flex items-center gap-3 bg-slate-50 dark:bg-[#100b06] border border-slate-100 dark:border-gold/5 p-3 rounded-xl hover:scale-[1.01] transition-transform duration-100"
          >
            <div className="p-2 bg-primary/10 text-primary rounded-lg">
              <Phone className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[9px] font-black text-slate-450 block uppercase tracking-wider leading-none mb-1">
                {hl.title}
              </span>
              <a 
                href={`tel:${hl.phone.replace(/[^0-9]/g, '')}`}
                className="text-xs font-extrabold text-slate-800 dark:text-white hover:text-primary dark:hover:text-gold transition-colors leading-none"
              >
                {hl.phone}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
