import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Mail, Lock, User, IdCard, Landmark, GraduationCap } from 'lucide-react';
import AwarenessGlow from '../components/AwarenessGlow';

export default function Login() {
  const { setCurrentView, setUser, showToast, t } = useApp();
  const [isLoginMode, setIsLoginMode] = useState(true);
  
  // Form states
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    college: '',
    department: 'Computer Science & Engineering',
    year: '1st Year',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoginMode) {
      if (!formData.email || !formData.password) {
        showToast("Error", "Please fill in all fields.", "error");
        return;
      }
      
      // Setup demo student or admin login
      if (formData.email.toLowerCase() === 'admin@college.edu') {
        showToast("Success", "Welcome back, Safety Administrator!");
        setCurrentView('admin-dashboard');
      } else {
        // Log in normal student
        setUser(prev => ({
          ...prev,
          name: prev.name || "Alex Johnson",
          email: formData.email,
        }));
        showToast("Success", "Successfully signed in.");
        setCurrentView('student-dashboard');
      }
    } else {
      if (!formData.name || !formData.studentId || !formData.college || !formData.email || !formData.password) {
        showToast("Error", "Please complete all fields to sign up.", "error");
        return;
      }

      // Populate user context with signup data
      setUser({
        id: formData.studentId,
        name: formData.name,
        email: formData.email,
        college: formData.college,
        department: formData.department,
        year: formData.year,
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
        safetyScore: 60, // starting score
        points: 100, // starting reward points
        level: 1,
        lessonsCompleted: 0,
        videosCompleted: 0,
        quizzesCompleted: 0,
        gamesCompleted: 0,
        pledgeCompleted: false,
        pledgeDate: null,
      });

      showToast("Success", "Account created successfully! +100 welcome points!");
      setCurrentView('student-dashboard');
    }
  };

  const handleOAuth = (provider) => {
    showToast("Social Sign In", `Authenticating securely with ${provider}...`);
    // Mock login after delay
    setTimeout(() => {
      setCurrentView('student-dashboard');
    }, 800);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-darkbg text-slate-900 dark:text-slate-100 flex items-center justify-center p-4 sm:p-6 transition-colors duration-200 overflow-hidden">

      {/* Animated ambient gold/orange glow */}
      <AwarenessGlow />

      <div className="relative z-10 w-full max-w-lg bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-8 rounded-3xl shadow-xl dark:shadow-primary/10">
        
        {/* Brand Logo & Welcome */}
        <div className="flex flex-col items-center text-center mb-8">
          <button 
            onClick={() => setCurrentView('landing')}
            className="bg-primary/10 p-3 rounded-2xl text-primary mb-3 hover:scale-105 transition-transform"
          >
            <ShieldCheck className="w-8 h-8" />
          </button>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {isLoginMode ? "Welcome Back to SafeZone 360" : "Join SafeZone 360"}
          </h2>
          <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">
            {isLoginMode ? "Sign in to keep learning and monitoring safety" : "Create an account to verify safety courses and submit reports"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {!isLoginMode && (
            <>
              {/* Full Name */}
              <div>
                <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#1c140b] border border-slate-200 dark:border-gold/15 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all"
                  />
                </div>
              </div>

              {/* Student ID & College */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5">
                    Student ID
                  </label>
                  <div className="relative">
                    <span className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-xs">ID</span>
                    <input
                      type="text"
                      name="studentId"
                      value={formData.studentId}
                      onChange={handleChange}
                      placeholder="SZ-9830"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#1c140b] border border-slate-200 dark:border-gold/15 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5">
                    College / University
                  </label>
                  <div className="relative">
                    <Landmark className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="college"
                      value={formData.college}
                      onChange={handleChange}
                      placeholder="STU Institute"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#1c140b] border border-slate-200 dark:border-gold/15 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Department & Academic Year */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5">
                    Department
                  </label>
                  <div className="relative">
                    <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#1c140b] border border-slate-200 dark:border-gold/15 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all appearance-none"
                    >
                      <option>Computer Science & Engineering</option>
                      <option>Mechanical Engineering</option>
                      <option>Electrical & Electronics</option>
                      <option>Information Technology</option>
                      <option>Business Administration</option>
                      <option>Science & Humanities</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5">
                    Academic Year
                  </label>
                  <div className="relative">
                    <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#1c140b] border border-slate-200 dark:border-gold/15 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all appearance-none"
                    >
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option>3rd Year</option>
                      <option>4th Year</option>
                    </select>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Email */}
          <div>
            <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@college.edu"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#1c140b] border border-slate-200 dark:border-gold/15 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all"
              />
            </div>
            {isLoginMode && (
              <button
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, email: 'admin@college.edu', password: 'admin123' }))}
                className="mt-1.5 text-[10px] font-semibold text-gold hover:underline"
              >
                Logging in as campus staff? Use Admin demo login →
              </button>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                Password
              </label>
              {isLoginMode && (
                <button
                  type="button"
                  onClick={() => showToast("Info", "Password recovery simulation.")}
                  className="text-[10px] font-semibold text-primary hover:underline"
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#1c140b] border border-slate-200 dark:border-gold/15 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white transition-all"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-2xl text-sm shadow-lg shadow-primary/20 hover:scale-[1.01] active:scale-95 transition-all mt-6"
          >
            {isLoginMode ? "Sign In" : "Register Profile"}
          </button>
        </form>

        {/* Social Authentication Splitter */}
        <div className="relative my-6 text-center">
          <hr className="border-slate-200 dark:border-gold/15" />
          <span className="bg-white dark:bg-darkbg-card px-3 text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 absolute left-1/2 -translate-x-1/2 -translate-y-1/2">
            Or login with
          </span>
        </div>

        {/* OAuth Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleOAuth('Google')}
            className="flex items-center justify-center gap-2.5 border border-slate-200 dark:border-gold/15 hover:bg-slate-50 dark:hover:bg-[#241a0e] py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.187 4.114-3.48 0-6.3-2.82-6.3-6.3s2.82-6.3 6.3-6.3c1.55 0 2.97.56 4.07 1.48l3.1-3.1C18.89 2.11 15.75 1 12.24 1 6.03 1 1 6.03 1 12.24s5.03 11.24 11.24 11.24c5.89 0 10.75-4.28 10.75-10.75 0-.64-.06-1.28-.18-1.9L12.24 10.285z" />
            </svg>
            Google
          </button>
          <button
            onClick={() => handleOAuth('College ID')}
            className="flex items-center justify-center gap-2.5 border border-slate-200 dark:border-gold/15 hover:bg-slate-50 dark:hover:bg-[#241a0e] py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors"
          >
            <span className="text-[10px] font-bold uppercase border border-slate-400 px-1 py-0.5 rounded leading-none">EDU</span>
            College ID
          </button>
        </div>

        {/* Privacy Note */}
        <div className="mt-8 text-center text-xs text-slate-400 dark:text-slate-500">
          <span>{t('appName')} ensures that your safety data is protected.</span>
          <div className="mt-2.5 font-medium">
            {isLoginMode ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLoginMode(!isLoginMode)}
              className="text-primary hover:underline font-bold"
            >
              {isLoginMode ? "Sign Up" : "Sign In"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
