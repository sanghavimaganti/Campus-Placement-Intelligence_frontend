import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Trophy, Building2 } from 'lucide-react';

export default function AnalyticsCharts({ analytics, onSelectStudent }) {
  if (!analytics) return null;

  const {
    department_stats = [],
    cgpa_distribution = [],
    backlog_distribution = [],
    top_skills = [],
    readiness_leaderboard = [],
    top_recruiters = [],
  } = analytics;

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  const customTooltipStyle = {
    backgroundColor: '#0f172a',
    borderColor: '#334155',
    borderRadius: '0.75rem',
    color: '#f8fafc',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
  };

  return (
    <div className="space-y-6 mt-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Department Breakdown */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-white">Department Placement Status</h3>
              <p className="text-xs text-slate-400">Total students vs placed count by branch</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={department_stats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="department" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={customTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="total" name="Total Students" fill="#475569" radius={[4, 4, 0, 0]} />
                <Bar dataKey="placed" name="Placed" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. CGPA Distribution */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-white">CGPA Score Distribution</h3>
              <p className="text-xs text-slate-400">Student count grouped by GPA bracket</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cgpa_distribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="range" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={customTooltipStyle} />
                <Bar dataKey="count" name="Students" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Backlog Distribution */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-white">Active Backlog Distribution</h3>
              <p className="text-xs text-slate-400">Students classified by active backlog count</p>
            </div>
          </div>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={backlog_distribution}
                  dataKey="count"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  innerRadius={60}
                  paddingAngle={4}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {backlog_distribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={customTooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 4. Top Skills */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-white">Top In-Demand Student Skills</h3>
              <p className="text-xs text-slate-400">Frequency of technical skills across student roster</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={top_skills}
                margin={{ top: 10, right: 20, left: 20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#94a3b8" fontSize={12} />
                <YAxis dataKey="skill" type="category" stroke="#94a3b8" fontSize={11} width={95} />
                <Tooltip contentStyle={customTooltipStyle} />
                <Bar dataKey="count" name="Students with skill" fill="#06b6d4" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Advanced Section: Readiness Leaderboard & Top Recruiters */}
      {(readiness_leaderboard.length > 0 || top_recruiters.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Readiness Leaderboard */}
          {readiness_leaderboard.length > 0 && (
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    Placement Readiness Leaderboard
                  </h3>
                  <p className="text-xs text-slate-400">Top 10 candidates ranked by multi-factor readiness score</p>
                </div>
              </div>
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {readiness_leaderboard.map((entry, idx) => (
                  <button
                    key={entry.student_id}
                    type="button"
                    onClick={() => onSelectStudent && onSelectStudent(entry.student_id)}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-950/60 hover:bg-slate-800/70 border border-slate-800/80 transition-all text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-extrabold ${
                        idx === 0 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : idx === 1 ? 'bg-slate-400/20 text-slate-200 border border-slate-400/30'
                        : idx === 2 ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                        : 'bg-slate-800 text-slate-400'
                      }`}>
                        {idx + 1}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-white">{entry.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono">
                          {entry.roll_number} • {entry.department} • CGPA {Number(entry.cgpa).toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-black text-emerald-400">{entry.readiness_score}</span>
                      <span className="block text-[10px] text-slate-500">{entry.placement_status}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Top Recruiters */}
          {top_recruiters.length > 0 && (
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-indigo-400" />
                    Top Corporate Drives & Funnel
                  </h3>
                  <p className="text-xs text-slate-400">Highest compensation drives with applicant & selection counts</p>
                </div>
              </div>
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {top_recruiters.map((rec, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{rec.company_name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-semibold">
                          {rec.tier}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">{rec.role}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-extrabold text-amber-300">₹ {rec.package_lpa} LPA</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        {rec.applicants_count} Applied • <span className="text-emerald-400 font-semibold">{rec.selected_count} Selected</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
