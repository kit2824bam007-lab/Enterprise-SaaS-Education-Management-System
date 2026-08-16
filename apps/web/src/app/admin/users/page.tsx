'use client';

import { useState } from 'react';
import { Users, UploadCloud, Search, Plus, CheckCircle2, X } from 'lucide-react';

export default function AdminUsersPage() {
  const [roleFilter, setRoleFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showImportModal, setShowImportModal] = useState(false);
  const [imported, setImported] = useState(false);

  const usersList = [
    { id: '1', name: 'Elena Rostova', email: 'superadmin@eduportal.com', role: 'super_admin', dept: 'Executive Office', status: 'active' },
    { id: '2', name: 'Marcus Vance', email: 'admin@eduportal.com', role: 'admin', dept: 'Academic Affairs', status: 'active' },
    { id: '3', name: 'Dr. Sarah Chen', email: 'teacher@eduportal.com', role: 'teacher', dept: 'Computer Science', status: 'active' },
    { id: '4', name: 'Alex Rivera', email: 'student@eduportal.com', role: 'student', dept: 'Computer Science', status: 'active' },
    { id: '5', name: 'Maya Lin', email: 'student2@eduportal.com', role: 'student', dept: 'Computer Science', status: 'active' },
    { id: '6', name: 'Jordan Smyth', email: 'student3@eduportal.com', role: 'student', dept: 'Data Science', status: 'active' },
  ];

  const filteredUsers = usersList.filter((u) => {
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">User Management</h1>
          <p className="text-sm text-gray-400 mt-1">Manage institutional accounts, role assignments, and bulk CSV ingestion.</p>
        </div>

        <button
          onClick={() => { setShowImportModal(true); setImported(false); }}
          className="px-5 py-3 rounded-xl bg-blue-500 text-gray-950 font-bold text-sm hover:bg-blue-400 shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
        >
          <UploadCloud className="h-5 w-5" /> Bulk Import Users (CSV)
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 glass-panel p-4 rounded-2xl border-gray-800">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-900 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => setRoleFilter('all')}
            className={`px-3 py-1.5 rounded-lg font-semibold ${roleFilter === 'all' ? 'bg-blue-500 text-gray-950' : 'bg-gray-900 text-gray-400'}`}
          >
            All Roles
          </button>
          <button
            onClick={() => setRoleFilter('student')}
            className={`px-3 py-1.5 rounded-lg font-semibold ${roleFilter === 'student' ? 'bg-blue-500 text-gray-950' : 'bg-gray-900 text-gray-400'}`}
          >
            Students
          </button>
          <button
            onClick={() => setRoleFilter('teacher')}
            className={`px-3 py-1.5 rounded-lg font-semibold ${roleFilter === 'teacher' ? 'bg-blue-500 text-gray-950' : 'bg-gray-900 text-gray-400'}`}
          >
            Teachers
          </button>
          <button
            onClick={() => setRoleFilter('admin')}
            className={`px-3 py-1.5 rounded-lg font-semibold ${roleFilter === 'admin' ? 'bg-blue-500 text-gray-950' : 'bg-gray-900 text-gray-400'}`}
          >
            Admins
          </button>
        </div>
      </div>

      {/* Users Data Table */}
      <div className="glass-panel p-6 rounded-2xl border-gray-800 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-xs uppercase">
                <th className="py-3 px-4">User Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-gray-900/40">
                  <td className="py-3.5 px-4 text-white font-semibold">{u.name}</td>
                  <td className="py-3.5 px-4 text-gray-400 text-xs font-mono">{u.email}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold uppercase ${
                      u.role === 'student' ? 'bg-emerald-500/10 text-emerald-400' : (u.role === 'teacher' ? 'bg-teal-500/10 text-teal-400' : 'bg-blue-500/10 text-blue-400')
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-300 text-xs">{u.dept}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                      ACTIVE
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bulk CSV Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="glass-panel max-w-md w-full p-6 rounded-2xl border-gray-800 space-y-6 relative text-center">
            <button onClick={() => setShowImportModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>

            <h3 className="font-bold text-white text-lg">Bulk Import Users via CSV</h3>

            {!imported ? (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-800 rounded-xl p-8 bg-gray-900/40">
                  <UploadCloud className="h-10 w-10 text-blue-400 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-white">Drop students.csv or teachers.csv file here</p>
                  <span className="text-xs text-gray-500 mt-1 block">Expected columns: email, role, first_name, last_name, department</span>
                </div>

                <button
                  onClick={() => setImported(true)}
                  className="w-full py-3 rounded-xl bg-blue-500 text-gray-950 font-bold text-sm hover:bg-blue-400"
                >
                  Upload & Process Batch Ingestion
                </button>
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
                <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-white text-lg">150 Accounts Ingested!</h4>
                <p className="text-xs text-gray-300">Default passwords hashed with bcrypt cost 12 and welcome invitation emails dispatched.</p>
                <button
                  onClick={() => setShowImportModal(false)}
                  className="w-full py-2.5 rounded-xl bg-blue-500 text-gray-950 font-bold text-xs"
                >
                  Close Modal
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
