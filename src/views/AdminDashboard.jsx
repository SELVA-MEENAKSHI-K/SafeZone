import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  BarChart3, 
  Compass, 
  ShieldAlert, 
  Settings, 
  Eye, 
  ChevronRight, 
  Clock,
  ExternalLink
} from 'lucide-react';

export default function AdminDashboard() {
  const { reports, updateReportStatus, setCurrentView, t } = useApp();
  const [selectedReportId, setSelectedReportId] = useState(null);

  // Derive counts
  const totalReports = reports.length;
  const pendingReports = reports.filter(r => r.status !== 'Resolved').length;
  const resolvedReports = reports.filter(r => r.status === 'Resolved').length;

  const activeReportDetail = reports.find(r => r.complaintId === selectedReportId);

  // Mock charts stats data
  const categoryCounts = {
    "Ragging": reports.filter(r => r.category === 'Ragging').length,
    "Drug-related Concern": reports.filter(r => r.category === 'Drug-related Concern').length,
    "Harassment": reports.filter(r => r.category === 'Harassment').length,
    "Witnessed Incident": reports.filter(r => r.category === 'Witnessed Incident').length,
    "Other Safety Concern": reports.filter(r => r.category === 'Other Safety').length
  };

  const getPriority = (category) => {
    if (category === 'Drug-related Concern' || category === 'Ragging') return 'High';
    if (category === 'Harassment') return 'Medium';
    return 'Low';
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkbg text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
      
      {/* Top Admin Header */}
      <header className="px-6 h-16 bg-white dark:bg-darkbg-card border-b border-slate-200 dark:border-gold/15 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-xl text-primary animate-pulse-safe">
            <Settings className="w-5.5 h-5.5" />
          </div>
          <div>
            <h1 className="font-extrabold text-sm uppercase tracking-wider text-slate-800 dark:text-white">
              {t('adminTitle')}
            </h1>
            <span className="text-[10px] text-slate-400 font-semibold uppercase block">
              SafeZone 360 Control Room
            </span>
          </div>
        </div>
        
        <button
          onClick={() => setCurrentView('student-dashboard')}
          className="text-xs font-bold border border-slate-200 dark:border-gold/15 hover:bg-slate-50 dark:hover:bg-[#241a0e] px-4 py-2 rounded-xl transition-all"
        >
          Return to Student Mode
        </button>
      </header>

      {/* Main Admin Grid */}
      <main className="flex-1 p-6 space-y-8 max-w-7xl mx-auto w-full">
        
        {/* Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-5 rounded-3xl shadow-sm flex items-center gap-4">
            <div className="p-3.5 bg-primary/10 text-primary rounded-2xl">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">{t('adminTotalStudents')}</span>
              <span className="text-xl font-black text-slate-800 dark:text-white mt-1">1,250</span>
            </div>
          </div>

          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-5 rounded-3xl shadow-sm flex items-center gap-4">
            <div className="p-3.5 bg-orange-500/10 text-orange-500 rounded-2xl">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">{t('adminReportsReceived')}</span>
              <span className="text-xl font-black text-slate-800 dark:text-white mt-1">{totalReports}</span>
            </div>
          </div>

          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-5 rounded-3xl shadow-sm flex items-center gap-4">
            <div className="p-3.5 bg-warning/10 text-warning rounded-2xl">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">{t('adminPendingReports')}</span>
              <span className="text-xl font-black text-slate-800 dark:text-white mt-1">{pendingReports}</span>
            </div>
          </div>

          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-5 rounded-3xl shadow-sm flex items-center gap-4">
            <div className="p-3.5 bg-success/10 text-success rounded-2xl">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">{t('adminResolvedReports')}</span>
              <span className="text-xl font-black text-slate-800 dark:text-white mt-1">{resolvedReports}</span>
            </div>
          </div>

        </div>

        {/* Analytics Section Custom SVG Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Monthly Report Trends */}
          <div className="lg:col-span-2 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 rounded-3xl shadow-sm flex flex-col justify-between h-80">
            <div>
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-4.5 h-4.5 text-primary" />
                <span>Monthly Complaint Trends (2026)</span>
              </h3>
              <p className="text-[10px] text-slate-400">Security logs generated per calendar month</p>
            </div>
            
            {/* Custom SVG Bar Graph */}
            <div className="w-full flex-1 flex items-end gap-5.5 pt-6 px-4">
              {[
                { m: 'Mar', v: 40 },
                { m: 'Apr', v: 60 },
                { m: 'May', v: 20 },
                { m: 'Jun', v: 75 },
                { m: 'Jul', v: 95 },
                { m: 'Aug', v: 30 }
              ].map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="relative w-full flex items-end justify-center bg-slate-50 dark:bg-[#100b06] rounded-lg h-36">
                    <div 
                      className="bg-primary/80 group-hover:bg-primary w-5/6 rounded-lg transition-all"
                      style={{ height: `${item.v}%` }}
                    />
                    {/* Tooltip */}
                    <span className="absolute -top-6 text-[10px] font-bold bg-slate-800 text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.v} cases
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.m}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Distribution */}
          <div className="lg:col-span-1 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 rounded-3xl shadow-sm flex flex-col justify-between h-80">
            <div>
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
                <Compass className="w-4.5 h-4.5 text-secondary" />
                <span>{t('adminCategoryDistribution')}</span>
              </h3>
              <p className="text-[10px] text-slate-400">Filing breakdown categorised by type</p>
            </div>

            {/* Custom Vertical Bar metrics */}
            <div className="space-y-3.5 pt-4 flex-1 flex flex-col justify-center">
              {[
                { name: "Ragging", count: categoryCounts["Ragging"] || 0, pct: 40, color: "bg-primary" },
                { name: "Drug Concerns", count: categoryCounts["Drug-related Concern"] || 0, pct: 30, color: "bg-danger" },
                { name: "Harassment", count: categoryCounts["Harassment"] || 0, pct: 20, color: "bg-amber-500" },
                { name: "Other Safety", count: categoryCounts["Other Safety Concern"] || 0, pct: 10, color: "bg-slate-400" }
              ].map((item, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex justify-between font-semibold">
                    <span className="text-slate-600 dark:text-slate-300">{item.name}</span>
                    <span className="text-slate-800 dark:text-white font-extrabold">{item.count} cases</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-[#100b06] h-2 rounded-full overflow-hidden">
                    <div className={`${item.color} h-full rounded-full`} style={{ width: `${Math.max(5, item.count * 20)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Complaint management table */}
        <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-gold/15 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-white">
                {t('adminComplaintTable')}
              </h3>
              <p className="text-[10px] text-slate-400">Review, evaluate progress status, and close campus incidents securely.</p>
            </div>
            <span className="flex items-center gap-1.5 text-[9px] font-bold text-success uppercase tracking-wider shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
              </span>
              Live Feed
            </span>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-gold/15 bg-slate-50/50 dark:bg-[#1c140b]/20 text-slate-400 uppercase font-bold tracking-wider">
                  <th className="p-4">Complaint ID</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Submission Date</th>
                  <th className="p-4">Reporter Status</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Current Status</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-darkbg-border text-slate-700 dark:text-slate-300 font-semibold">
                {reports.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-10 text-center text-slate-400 font-normal text-xs">
                      No incidents reported yet. New submissions from students will appear here instantly.
                    </td>
                  </tr>
                )}
                {reports.map((rep) => {
                  const prio = getPriority(rep.category);
                  let prioBadge = 'bg-slate-100 text-slate-600';
                  if (prio === 'High') prioBadge = 'bg-danger/10 text-danger';
                  if (prio === 'Medium') prioBadge = 'bg-amber-500/10 text-amber-500';

                  let statusBadge = 'bg-slate-100 text-slate-500';
                  if (rep.status === 'Resolved') statusBadge = 'bg-success/10 text-success';
                  if (rep.status === 'Under Review') statusBadge = 'bg-orange-500/10 text-orange-500';
                  if (rep.status === 'Action Taken') statusBadge = 'bg-warning/10 text-warning';

                  return (
                    <tr key={rep.complaintId} className="hover:bg-slate-50/50 dark:hover:bg-[#241a0e]/10">
                      <td className="p-4 font-black tracking-wider text-slate-800 dark:text-white">{rep.complaintId}</td>
                      <td className="p-4">{rep.category}</td>
                      <td className="p-4">{rep.date}</td>
                      <td className="p-4 font-normal">
                        {rep.anonymous ? (
                          <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded">🔒 Protected (Anonymous)</span>
                        ) : (
                          <span>👤 Alex Johnson (Identified)</span>
                        )}
                      </td>
                      <td className="p-4">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${prioBadge}`}>
                          {prio}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${statusBadge}`}>
                          {rep.status}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => setSelectedReportId(rep.complaintId)}
                          className="p-1.5 border border-slate-200 dark:border-gold/15 hover:bg-slate-100 dark:hover:bg-[#241a0e] rounded-lg text-slate-500 hover:text-primary transition-colors inline-flex items-center justify-center"
                          title="Review Incident Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      {/* Review details Overlay panel */}
      {activeReportDetail && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-gold/15">
              <h4 className="font-extrabold text-sm text-slate-800 dark:text-white tracking-wider flex items-center gap-1">
                <ShieldAlert className="w-4.5 h-4.5 text-danger animate-pulse" />
                <span>Reviewing {activeReportDetail.complaintId}</span>
              </h4>
              <button 
                onClick={() => setSelectedReportId(null)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Close
              </button>
            </div>

            <div className="space-y-3.5 text-xs text-slate-600 dark:text-slate-400 leading-normal">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-slate-400">Category</p>
                  <p className="font-bold text-slate-800 dark:text-white">{activeReportDetail.category}</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-400">Reporter Identity</p>
                  <p className="font-bold text-slate-800 dark:text-white">
                    {activeReportDetail.anonymous ? "Protected (Anonymous)" : "Alex Johnson (CS Dept)"}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-semibold text-slate-400">Location & Date</p>
                <p className="font-bold text-slate-800 dark:text-white">
                  📍 {activeReportDetail.location} ({activeReportDetail.date} {activeReportDetail.time})
                </p>
              </div>

              <div className="bg-slate-50 dark:bg-[#100b06] p-4 rounded-xl border border-slate-100 dark:border-gold/15 leading-relaxed font-medium text-slate-700 dark:text-slate-300 italic">
                "{activeReportDetail.description}"
              </div>

              {/* Status Update Options */}
              <div className="space-y-2 pt-2">
                <p className="font-bold text-slate-800 dark:text-white uppercase tracking-wider text-[10px]">Update Review Status</p>
                <div className="grid grid-cols-2 gap-2">
                  {['Under Review', 'Action Taken', 'Resolved'].map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        updateReportStatus(activeReportDetail.complaintId, st);
                        setSelectedReportId(null);
                      }}
                      className={`py-2 rounded-xl text-[10px] font-bold border transition-colors outline-none ${
                        activeReportDetail.status === st
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-slate-200 dark:border-slate-850 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
