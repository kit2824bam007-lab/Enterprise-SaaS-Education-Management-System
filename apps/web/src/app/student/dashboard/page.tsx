'use client';

import Link from 'next/link';
import { 
  BookOpen, 
  Award, 
  QrCode, 
  Clock, 
  BrainCircuit, 
  Sparkles, 
  ArrowUpRight, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const gpaData = [
  { semester: 'Sem 1', gpa: 3.60 },
  { semester: 'Sem 2', gpa: 3.75 },
  { semester: 'Sem 3', gpa: 3.82 },
  { semester: 'Sem 4', gpa: 3.92 },
];

export default function StudentDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="p-8 rounded-2xl bg-white border border-rose-200 shadow-sm relative overflow-hidden bg-gradient-to-r from-rose-50/60 via-white to-maroon-50/40">
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 border border-rose-200 text-[#800020] text-xs font-bold mb-3">
            <Sparkles className="h-3.5 w-3.5 text-[#800020]" /> AI Academic Health Index: 92.5 / 100
          </div>
          <h1 className="text-3xl font-extrabold text-[#800020]">Welcome back, Alex! 👋</h1>
          <p className="text-slate-600 text-sm mt-2 leading-relaxed font-medium">
            You are on track for Dean's List honors in Fall 2026. You have 1 pending assignment due in 3 days.
          </p>
        </div>
        <div className="absolute right-6 top-6 hidden md:block">
          <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-1.5 shadow-xs">
            <ShieldCheck className="h-4 w-4 text-emerald-600" /> Student Role Authorized
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-rose-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Enrolled Courses</span>
            <div className="h-9 w-9 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-[#800020]">
              <BookOpen className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900">4</p>
          <span className="text-xs font-semibold text-slate-500 mt-1 inline-block">16 Total Credits</span>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-rose-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Attendance Rate</span>
            <div className="h-9 w-9 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-[#800020]">
              <QrCode className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-[#800020]">96.8%</p>
          <span className="text-xs text-emerald-700 font-bold mt-1 inline-flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5" /> Excellent Standing
          </span>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-rose-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cumulative GPA</span>
            <div className="h-9 w-9 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-[#800020]">
              <Award className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900">3.92</p>
          <span className="text-xs text-[#800020] font-bold mt-1 inline-block">Top 5% of Department</span>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-rose-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pending Tasks</span>
            <div className="h-9 w-9 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-amber-600">2</p>
          <span className="text-xs text-amber-700 font-semibold mt-1 inline-block">Next: Raft Consensus</span>
        </div>
      </div>

      {/* Main Charts & Deadlines Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* GPA Trajectory Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-[#800020]">Academic GPA Growth Trajectory</h3>
            <span className="text-xs text-slate-500 font-mono font-semibold">Predicted Target: 3.95</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={gpaData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="semester" stroke="#64748b" fontSize={12} />
                <YAxis domain={[3.0, 4.0]} stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} />
                <Line type="monotone" dataKey="gpa" stroke="#800020" strokeWidth={3.5} dot={{ fill: '#800020', r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#800020] font-extrabold text-sm">
              <BrainCircuit className="h-5 w-5" /> AI Academic Recommendation
            </div>
            <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200/80 space-y-2">
              <span className="text-xs font-bold text-[#800020] uppercase tracking-wider">Strength Alert</span>
              <h4 className="font-bold text-slate-900 text-sm">Top 5% score in Raft Consensus Engine</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Your log replication implementation scored exceptionally high. You have been recommended as a Peer Mentor for Cloud Systems.
              </p>
            </div>
          </div>

          <Link
            href="/student/ai-insights"
            className="w-full py-3 rounded-xl bg-[#800020] text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-[#68001a] shadow-md shadow-maroon-900/10 transition-all mt-4"
          >
            View Full Study Plan & Insights <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

