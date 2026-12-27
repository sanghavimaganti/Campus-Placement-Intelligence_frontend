import React, { useEffect, useState } from 'react';
import { X, Users, Search, CheckCircle2, AlertCircle } from 'lucide-react';
import { getCompanyApplicants, updateApplicationStatus } from '../api/client';

const PIPELINE_STAGES = ['Applied', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected'];

export default function DriveApplicantsModal({ companyId, onClose, onSelectStudent, onStatusUpdated }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const loadApplicants = () => {
    if (!companyId) return;
    setLoading(true);
    getCompanyApplicants(companyId)
      .then((res) => setData(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadApplicants();
  }, [companyId]);

  if (!companyId) return null;

  const handleStageChange = async (applicationId, newStatus) => {
    setUpdatingId(applicationId);
    setFeedback(null);
    try {
      await updateApplicationStatus(applicationId, newStatus, `Updated to ${newStatus} by TPO`);
      setFeedback({ type: 'success', message: `Applicant status updated to ${newStatus}.` });
      loadApplicants();
      if (onStatusUpdated) onStatusUpdated();
    } catch (err) {
      setFeedback({ type: 'error', message: err.response?.data?.detail || 'Failed to update status' });
    } finally {
      setUpdatingId(null);
    }
  };

  const applicants = (data?.applicants || []).filter((a) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return a.name.toLowerCase().includes(term) || a.roll_number.toLowerCase().includes(term);
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Selected':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'Interview Scheduled':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'Shortlisted':
        return 'bg-sky-500/15 text-sky-300 border-sky-500/30';
      case 'Rejected':
        return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
      default:
        return 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                {data?.company_name || 'Company'} Drive Applicants
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-medium">
                  {data?.total_applicants || 0} Registered
                </span>
              </h3>
              <p className="text-xs text-slate-400">{data?.role} • Manage Hiring Pipeline Stages</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter bar */}
        <div className="p-4 bg-slate-950/40 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search applicant name or roll..."
              className="w-full bg-slate-800 text-xs pl-9 pr-3 py-2 rounded-xl border border-slate-700 text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {feedback && (
            <div className={`px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 border ${
              feedback.type === 'success'
                ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-950/40 border-rose-500/30 text-rose-300'
            }`}>
              {feedback.type === 'success' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
              <span>{feedback.message}</span>
            </div>
          )}
        </div>

        {/* Table of Applicants */}
        <div className="overflow-y-auto flex-1 p-6">
          {loading ? (
            <div className="py-12 text-center text-xs text-slate-400">Loading registered applicants...</div>
          ) : applicants.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400">No student applicants recorded for this drive yet.</div>
          ) : (
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/60 text-slate-400 uppercase text-[11px] font-semibold border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">Roll No</th>
                  <th className="px-4 py-3">Student Name</th>
                  <th className="px-4 py-3">Dept</th>
                  <th className="px-4 py-3">CGPA</th>
                  <th className="px-4 py-3">Readiness</th>
                  <th className="px-4 py-3">Hiring Pipeline Stage</th>
                  <th className="px-4 py-3">Applied At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {applicants.map((a) => (
                  <tr
                    key={a.application_id}
                    onClick={() => onSelectStudent(a.student_id)}
                    className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3 font-mono text-slate-200">{a.roll_number}</td>
                    <td className="px-4 py-3 font-medium text-white">{a.name}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 font-semibold text-[10px]">
                        {a.department}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-bold text-slate-100">{Number(a.cgpa).toFixed(2)}</td>
                    <td className="px-4 py-3 font-bold text-indigo-400">{a.readiness_score} / 100</td>
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={a.status}
                        disabled={updatingId === a.application_id}
                        onChange={(e) => handleStageChange(a.application_id, e.target.value)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border focus:outline-none cursor-pointer ${getStatusStyle(a.status)}`}
                      >
                        {PIPELINE_STAGES.map((stage) => (
                          <option key={stage} value={stage} className="bg-slate-900 text-slate-200">
                            {stage}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{a.applied_at || 'Recently'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
