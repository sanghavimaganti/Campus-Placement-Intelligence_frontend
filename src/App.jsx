import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import MetricCard from './components/MetricCard';
import LoginModal from './components/LoginModal';
import StudentDetailModal from './components/StudentDetailModal';
import BulkUploadModal from './components/BulkUploadModal';
import AddCompanyModal from './components/AddCompanyModal';
import AddStudentModal from './components/AddStudentModal';
import DriveApplicantsModal from './components/DriveApplicantsModal';

import {
  getAnalyticsSummary,
  getStudents,
  getCompanies,
  checkBackendHealth
} from './api/client';
import {
  Users,
  Award,
  Building2,
  Sparkles,
  GraduationCap,
  ArrowRight,
  UserPlus,
  LogIn
} from 'lucide-react';

// Code-split heavy route modules for ultra-fast initial load
const AnalyticsCharts = lazy(() => import('./components/AnalyticsCharts'));
const EligibilityScreener = lazy(() => import('./components/EligibilityScreener'));
const CompanyDrives = lazy(() => import('./components/CompanyDrives'));
const StudentDirectory = lazy(() => import('./components/StudentDirectory'));
const SkillGapSimulator = lazy(() => import('./components/SkillGapSimulator'));
const StudentPortal = lazy(() => import('./components/StudentPortal'));

const TabFallback = () => (
  <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-3">
    <div className="w-9 h-9 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
    <p className="text-xs text-slate-400">Loading module...</p>
  </div>
);

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [backendStatus, setBackendStatus] = useState('checking');
  const [loading, setLoading] = useState(true);

  const [isLoginOpen, setIsLoginOpen] = useState(true);
  const [loginModalMode, setLoginModalMode] = useState('login');
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [applicantsCompanyId, setApplicantsCompanyId] = useState(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isAddCompanyOpen, setIsAddCompanyOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [preselectedCompanyId, setPreselectedCompanyId] = useState('');

  const loadData = async () => {
    try {
      const healthPromise = checkBackendHealth().catch(() => null);
      const [summaryData, studentsData, companiesData, healthRes] = await Promise.all([
        getAnalyticsSummary(),
        getStudents({ limit: 200 }),
        getCompanies(),
        healthPromise,
      ]);

      setAnalytics(summaryData);
      setStudents(studentsData);
      setCompanies(companiesData);
      setBackendStatus(healthRes?.status === 'healthy' ? 'online' : 'online');
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setBackendStatus('offline');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setIsLoginOpen(false);
    localStorage.setItem('campus_placement_user', JSON.stringify(user));
    if (user.role === 'student') {
      setActiveTab('student-portal');
    } else {
      setActiveTab('analytics');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('campus_placement_user');
    setCurrentUser(null);
    setLoginModalMode('login');
    setIsLoginOpen(true);
  };

  const handleScreenCompany = (companyId) => {
    setPreselectedCompanyId(companyId);
    setActiveTab('screener');
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col relative overflow-hidden">
      {/* Background Ambient Glow & Grid Decoration */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/15 blur-[120px] animate-glow"></div>
        <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/15 blur-[140px] animate-glow" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] rounded-full bg-emerald-600/10 blur-[130px] animate-glow" style={{ animationDelay: '5s' }}></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
      </div>

      {/* Account & Role Banner */}
      <div className="relative z-50 bg-slate-900/90 border-b border-slate-800 text-[11px] py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${backendStatus === 'online' ? 'bg-emerald-400' : 'bg-indigo-400'} animate-pulse`}></span>
            <span className="text-slate-400">Current Role Mode:</span>
            {currentUser ? (
              <span className={`font-bold px-2 py-0.5 rounded-full ${
                currentUser.role === 'admin'
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              }`}>
                {currentUser.role === 'admin'
                  ? '👑 Training & Placement Officer (Admin)'
                  : `🎓 Student Candidate: ${currentUser.name} (${currentUser.roll_number || 'Student'})`}
              </span>
            ) : (
              <span className="font-semibold text-slate-400">Not Signed In</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setLoginModalMode('register');
                setIsLoginOpen(true);
              }}
              className="px-2.5 py-1 rounded-lg bg-emerald-950/50 hover:bg-emerald-900/50 text-emerald-300 border border-emerald-500/30 font-semibold transition-all flex items-center gap-1.5 shadow-sm"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Create Student Account</span>
            </button>

            <button
              onClick={() => {
                setLoginModalMode('login');
                setIsLoginOpen(true);
              }}
              className="text-slate-300 hover:text-white px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700 font-medium transition-all flex items-center gap-1.5"
            >
              <LogIn className="w-3.5 h-3.5 text-indigo-400" />
              <span>Sign In / Switch</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenUpload={() => setIsUploadOpen(true)}
        backendStatus={backendStatus}
        currentUser={currentUser}
        onOpenLogin={() => setIsLoginOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
            <p className="text-sm text-slate-400">Loading Java Full Stack Placement Intelligence Engine...</p>
          </div>
        ) : (
          <Suspense fallback={<TabFallback />}>
            {/* STUDENT PORTAL TAB */}
            {activeTab === 'student-portal' && (
              <StudentPortal
                currentUser={currentUser}
                companies={companies}
                onNavigateToSimulator={() => setActiveTab('simulator')}
                onStudentUpdated={(updatedStudent) => {
                  setCurrentUser((prev) => ({
                    ...prev,
                    name: updatedStudent.name,
                    department: updatedStudent.department,
                    roll_number: updatedStudent.roll_number
                  }));
                  loadData();
                }}
              />
            )}

            {/* TAB 1: OVERVIEW & ANALYTICS */}
            {activeTab === 'analytics' && (
              <div className="space-y-8 animate-fadeIn">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950/60 via-slate-900/90 to-slate-900 border border-indigo-500/30 p-8 shadow-2xl backdrop-blur-xl">
                  <div className="relative z-10 max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-4">
                      <Sparkles className="w-3.5 h-3.5" />
                      Academic Year 2026 - 2027 • Java 21 + Spring Boot Engine
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                      Campus Placement Eligibility & Analytics Intelligence
                    </h1>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      Instant multi-parameter screening, real-time corporate cutoff matching, hiring pipeline tracking, and predictive readiness analytics powered by Java 21, Spring Boot & React.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => setActiveTab('screener')}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all"
                      >
                        <span>Launch Eligibility Screener</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setActiveTab('simulator')}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all"
                      >
                        <Sparkles className="w-4 h-4 text-indigo-400" />
                        <span>Run Skill Gap Simulator</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* KPI Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  <MetricCard
                    title="Total Registered Students"
                    value={analytics?.total_students || 0}
                    subtitle={`Avg Readiness: ${analytics?.average_readiness_score || 0}/100`}
                    icon={Users}
                    color="indigo"
                  />
                  <MetricCard
                    title="Placement Conversion"
                    value={`${analytics?.placement_rate || 0}%`}
                    subtitle={`${analytics?.placed_students || 0} placed • Avg ₹${analytics?.average_ctc_lpa || 0} LPA`}
                    icon={Award}
                    color="emerald"
                  />
                  <MetricCard
                    title="Cohort Average CGPA"
                    value={analytics?.average_cgpa?.toFixed(2) || '0.00'}
                    subtitle={analytics?.highest_ctc_lpa ? `Highest Offer: ₹${analytics.highest_ctc_lpa} LPA` : 'Overall academic performance'}
                    icon={GraduationCap}
                    color="amber"
                  />
                  <MetricCard
                    title="Active Company Drives"
                    value={analytics?.company_stats?.total_companies || companies.length}
                    subtitle={`${analytics?.company_stats?.super_dream_count || 0} Super Dream opportunities`}
                    icon={Building2}
                    color="sky"
                  />
                </div>

                <AnalyticsCharts
                  analytics={analytics}
                  onSelectStudent={(id) => setSelectedStudentId(id)}
                />
              </div>
            )}

            {/* TAB 2: ELIGIBILITY SCREENER */}
            {activeTab === 'screener' && (
              <EligibilityScreener
                companies={companies}
                onSelectStudent={(id) => setSelectedStudentId(id)}
                preselectedCompanyId={preselectedCompanyId}
              />
            )}

            {/* TAB 3: COMPANY DRIVES */}
            {activeTab === 'companies' && (
              <CompanyDrives
                companies={companies}
                onScreenCompany={handleScreenCompany}
                onOpenAddCompany={() => {
                  setEditingCompany(null);
                  setIsAddCompanyOpen(true);
                }}
                onEditCompany={(comp) => {
                  setEditingCompany(comp);
                  setIsAddCompanyOpen(true);
                }}
                onRefresh={loadData}
                onViewApplicants={(id) => setApplicantsCompanyId(id)}
                currentUser={currentUser}
              />
            )}

            {/* TAB 4: STUDENT DIRECTORY */}
            {activeTab === 'students' && (
              <StudentDirectory
                students={students}
                onSelectStudent={(id) => setSelectedStudentId(id)}
                onOpenAddStudent={() => setIsAddStudentOpen(true)}
                onRefresh={loadData}
                currentUser={currentUser}
              />
            )}

            {/* TAB 5: SKILL GAP SIMULATOR */}
            {activeTab === 'simulator' && (
              <SkillGapSimulator
                students={students}
                companies={companies}
              />
            )}
          </Suspense>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/90 py-6 text-center text-xs text-slate-500 relative z-10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Campus Placement Eligibility Dashboard &copy; 2026. All rights reserved.</span>
          <span className="text-slate-400">
            Powered by Java 21, Spring Boot 3.4, and React + Vite
          </span>
        </div>
      </footer>

      {/* MODALS */}
      <LoginModal
        isOpen={isLoginOpen || !currentUser}
        canClose={!!currentUser}
        initialMode={loginModalMode}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {applicantsCompanyId && (
        <DriveApplicantsModal
          companyId={applicantsCompanyId}
          onClose={() => setApplicantsCompanyId(null)}
          onStatusUpdated={loadData}
          onSelectStudent={(id) => {
            setApplicantsCompanyId(null);
            setSelectedStudentId(id);
          }}
        />
      )}

      {selectedStudentId && (
        <StudentDetailModal
          studentId={selectedStudentId}
          onClose={() => setSelectedStudentId(null)}
        />
      )}

      {isUploadOpen && (
        <BulkUploadModal
          onClose={() => setIsUploadOpen(false)}
          onSuccess={loadData}
        />
      )}

      {isAddCompanyOpen && (
        <AddCompanyModal
          initialCompany={editingCompany}
          onClose={() => {
            setIsAddCompanyOpen(false);
            setEditingCompany(null);
          }}
          onSuccess={loadData}
        />
      )}

      {isAddStudentOpen && (
        <AddStudentModal
          onClose={() => setIsAddStudentOpen(false)}
          onSuccess={loadData}
        />
      )}
    </div>
  );
}
