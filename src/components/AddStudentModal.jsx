import React, { useState } from 'react';
import { X, UserPlus, AlertCircle } from 'lucide-react';
import { createStudent } from '../api/client';

export default function AddStudentModal({ onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    roll_number: '',
    name: '',
    email: '',
    gender: 'Male',
    department: 'CSE',
    cgpa: 8.0,
    tenth_percentage: 80.0,
    twelfth_percentage: 80.0,
    active_backlogs: 0,
    history_of_backlogs: 0,
    skills: 'Java, Spring Boot, SQL, React',
    projects_count: 2,
    internships_count: 1,
    certifications_count: 1,
    placement_status: 'Unplaced',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.roll_number.trim() || !formData.name.trim() || !formData.email.trim()) {
      setError('Roll number, name, and email are required.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await createStudent({
        ...formData,
        roll_number: formData.roll_number.trim().toUpperCase(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        cgpa: parseFloat(formData.cgpa),
        tenth_percentage: parseFloat(formData.tenth_percentage),
        twelfth_percentage: parseFloat(formData.twelfth_percentage),
        active_backlogs: parseInt(formData.active_backlogs) || 0,
        history_of_backlogs: parseInt(formData.history_of_backlogs) || 0,
        projects_count: parseInt(formData.projects_count) || 0,
        internships_count: parseInt(formData.internships_count) || 0,
        certifications_count: parseInt(formData.certifications_count) || 0,
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to add student record');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Add Student Candidate</h3>
              <p className="text-xs text-slate-400">Enroll a new student into the placement directory</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Roll Number *</label>
              <input
                type="text"
                required
                value={formData.roll_number}
                onChange={(e) => setFormData({ ...formData, roll_number: e.target.value })}
                placeholder="e.g. 22CS105"
                className="w-full bg-slate-800 text-xs text-slate-200 px-3 py-2 rounded-xl border border-slate-700 uppercase"
              />
            </div>
            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Niharika Rao"
                className="w-full bg-slate-800 text-xs text-slate-200 px-3 py-2 rounded-xl border border-slate-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-1">
              <label className="text-xs text-slate-300 font-semibold block mb-1">Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="student@campus.edu"
                className="w-full bg-slate-800 text-xs text-slate-200 px-3 py-2 rounded-xl border border-slate-700"
              />
            </div>
            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Department</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full bg-slate-800 text-xs text-slate-200 px-3 py-2 rounded-xl border border-slate-700"
              >
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="AIDS">AIDS</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="MECH">MECH</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full bg-slate-800 text-xs text-slate-200 px-3 py-2 rounded-xl border border-slate-700"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">CGPA</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                value={formData.cgpa}
                onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                className="w-full bg-slate-800 text-xs text-slate-200 px-3 py-2 rounded-xl border border-slate-700"
              />
            </div>
            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">10th %</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={formData.tenth_percentage}
                onChange={(e) => setFormData({ ...formData, tenth_percentage: e.target.value })}
                className="w-full bg-slate-800 text-xs text-slate-200 px-3 py-2 rounded-xl border border-slate-700"
              />
            </div>
            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">12th %</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={formData.twelfth_percentage}
                onChange={(e) => setFormData({ ...formData, twelfth_percentage: e.target.value })}
                className="w-full bg-slate-800 text-xs text-slate-200 px-3 py-2 rounded-xl border border-slate-700"
              />
            </div>
            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Backlogs</label>
              <input
                type="number"
                min="0"
                value={formData.active_backlogs}
                onChange={(e) => setFormData({ ...formData, active_backlogs: e.target.value })}
                className="w-full bg-slate-800 text-xs text-slate-200 px-3 py-2 rounded-xl border border-slate-700"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-300 font-semibold block mb-1">Skills (comma separated)</label>
            <input
              type="text"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
              className="w-full bg-slate-800 text-xs text-slate-200 px-3 py-2 rounded-xl border border-slate-700"
            />
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold shadow-md shadow-emerald-600/20"
            >
              {loading ? 'Adding...' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
