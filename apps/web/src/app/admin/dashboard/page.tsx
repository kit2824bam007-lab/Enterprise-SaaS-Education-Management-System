'use client';

import { Users, BookOpen, ShieldCheck, Activity, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const deptData = [
  { name: 'Computer Sci', students: 450, avgGpa: 3.72 },
  { name: 'Data Sci', students: 380, avgGpa: 3.68 },
  { name: 'Electrical Eng', students: 240, avgGpa: 3.55 },
  { name: 'Info Systems', students: 180, avgGpa: 3.61 },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Institutional Overview</h1>
        <p className="text-sm text-gray-400 mt-1">High-level metrics, system health, and cross-department analytics.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl border-gray-800">
          <span className="text-xs font-semibold text-gray-400 uppercase">Total Active Users</span>
          <p className="text-3xl font-extrabold text-white mt-2">1,250</p>
          <span className="text-xs text-emerald-400 mt-1 block">1,120 Students • 130 Faculty</span>
        </div>

        <div className="glass-panel p-6 rounded-2xl border-gray-800">
          <span className="text-xs font-semibold text-gray-400 uppercase">Active Courses</span>
          <p className="text-3xl font-extrabold text-blue-400 mt-2">48 Courses</p>
          <span className="text-xs text-blue-400 mt-1 block">Fall 2026 Semester</span>
        </div>

        <div className="glass-panel p-6 rounded-2xl border-gray-800">
          <span className="text-xs font-semibold text-gray-400 uppercase">System Uptime</span>
          <p className="text-3xl font-extrabold text-emerald-400 mt-2">99.99%</p>
          <span className="text-xs text-emerald-400 mt-1 block font-mono">K8s Cluster Operational</span>
        </div>

        <div className="glass-panel p-6 rounded-2xl border-gray-800">
          <span className="text-xs font-semibold text-gray-400 uppercase">AI Insights Generated</span>
          <p className="text-3xl font-extrabold text-purple-400 mt-2">3,420</p>
          <span className="text-xs text-purple-400 mt-1 block">Daily 2 AM Batch Pipeline</span>
        </div>
      </div>

      {/* Department Breakdown Bar Chart */}
      <div className="glass-panel p-6 rounded-2xl border-gray-800 space-y-4">
        <h3 className="font-bold text-white text-lg">Department Enrollment & GPA Comparison</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deptData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px' }} />
              <Bar dataKey="students" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
