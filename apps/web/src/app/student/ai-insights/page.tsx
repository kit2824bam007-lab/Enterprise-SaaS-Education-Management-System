'use client';

import { BrainCircuit, Sparkles, BookOpen, Users, Calendar, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function StudentAIInsightsPage() {
  return (
    <div className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 border border-rose-200 text-[#800020] text-xs font-bold mb-2">
          <Sparkles className="h-3.5 w-3.5 text-[#800020]" /> XGBoost & BERT Academic Intelligence Service
        </div>
        <h1 className="text-2xl font-extrabold text-[#800020]">AI Personal Insights & Adaptive Plan</h1>
        <p className="text-sm text-slate-600 mt-1 font-medium">Real-time study recommendations tailored to your performance vector.</p>
      </div>

      {/* Adaptive Study Schedule */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <Calendar className="h-6 w-6 text-[#800020]" />
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">Adaptive Weekly Study Plan</h3>
              <p className="text-xs text-slate-500 font-medium">Focus: Mastering Consensus Protocols & Leader Election</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#800020] text-xs font-bold font-mono">
            Optimized for +3.5% GPA Boost
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-xs font-bold text-[#800020]">Monday</span>
            <p className="text-sm font-bold text-slate-900">Review Raft Term Logic & Heartbeats</p>
            <span className="text-xs text-slate-500 block font-medium">Duration: 45 mins</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-xs font-bold text-[#800020]">Wednesday</span>
            <p className="text-sm font-bold text-slate-900">Practice Quiz: Distributed Locks & 2PC</p>
            <span className="text-xs text-slate-500 block font-medium">Duration: 30 mins</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-xs font-bold text-[#800020]">Friday</span>
            <p className="text-sm font-bold text-slate-900">Group Coding Lab: Raft Log Compaction</p>
            <span className="text-xs text-slate-500 block font-medium">Duration: 60 mins</span>
          </div>
        </div>
      </div>

      {/* Suggested Resources & Peer Group Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Recommended Learning Resources */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-extrabold text-[#800020] text-lg flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#800020]" /> Recommended Study Material
          </h3>

          <div className="space-y-3">
            <a
              href="https://raft.github.io/"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between hover:border-rose-300 transition-all block"
            >
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Interactive Raft Consensus Visualizer</h4>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">Interactive Simulation • 30 mins</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#800020]" />
            </a>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Distributed Systems: Fault Tolerance & Log Replication</h4>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">Video Lecture • 45 mins</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#800020]" />
            </div>
          </div>
        </div>

        {/* Peer Study Group Matcher */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-extrabold text-[#800020] text-lg flex items-center gap-2">
            <Users className="h-5 w-5 text-[#800020]" /> AI Peer Group Compatibility Match
          </h3>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-900 text-base">Cloud Architecture Mastermind</h4>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-[#800020] text-xs font-bold">
                94% Compatibility
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Focus: Distributed Systems & Kubernetes • 4 Members • Meets Thursdays 5:00 PM
            </p>
            <button className="w-full py-2.5 rounded-xl bg-[#800020] text-white font-bold text-xs hover:bg-[#68001a] transition-all shadow-sm">
              Join Study Group
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
