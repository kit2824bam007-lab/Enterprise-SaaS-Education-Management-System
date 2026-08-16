'use client';

import { BarChart3, Download, Calendar, Filter } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const gradeDistribution = [
  { grade: 'A (90-100)', count: 450 },
  { grade: 'B (80-89)', count: 510 },
  { grade: 'C (70-79)', count: 180 },
  { grade: 'D (60-69)', count: 75 },
  { grade: 'F (<60)', count: 35 },
];

export default function AdminReportsPage() {
  const handleExportCSV = () => {
    alert('Exporting institutional academic performance report to CSV...');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Reports & Institutional Analytics</h1>
          <p className="text-sm text-gray-400 mt-1">Cross-sectional grade distributions, attendance trends, and AI aggregate reports.</p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-5 py-3 rounded-xl bg-blue-500 text-gray-950 font-bold text-sm hover:bg-blue-400 shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
        >
          <Download className="h-4 w-4" /> Export Analytics Report (CSV/PDF)
        </button>
      </div>

      {/* Grade Distribution Chart */}
      <div className="glass-panel p-6 rounded-2xl border-gray-800 space-y-4">
        <h3 className="font-bold text-white text-lg">Institutional Grade Distribution Histogram</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={gradeDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="grade" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
