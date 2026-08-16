'use client';

import Link from 'next/link';
import { 
  Users, 
  FileCheck, 
  AlertTriangle, 
  QrCode, 
  ArrowUpRight, 
  Clock, 
  Sparkles 
} from 'lucide-react';

export default function TeacherDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Welcome back, Dr. Chen!</h1>
        <p className="text-sm text-gray-400 mt-1">Here is your course overview and pending action items for today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl border-gray-800">
          <span className="text-xs font-semibold text-gray-400 uppercase">Active Courses</span>
          <p className="text-3xl font-extrabold text-white mt-2">2 Courses</p>
          <span className="text-xs text-gray-400 mt-1 block">90 Enrolled Students</span>
        </div>

        <div className="glass-panel p-6 rounded-2xl border-gray-800">
          <span className="text-xs font-semibold text-gray-400 uppercase">Pending Submissions</span>
          <p className="text-3xl font-extrabold text-amber-400 mt-2">14 Papers</p>
          <span className="text-xs text-amber-400 mt-1 block font-mono">Assignment 1 Raft Cluster</span>
        </div>

        <div className="glass-panel p-6 rounded-2xl border-gray-800">
          <span className="text-xs font-semibold text-gray-400 uppercase">At-Risk Alerts</span>
          <p className="text-3xl font-extrabold text-red-400 mt-2">3 Students</p>
          <span className="text-xs text-red-400 mt-1 block">Attendance &lt; 75%</span>
        </div>

        <div className="glass-panel p-6 rounded-2xl border-gray-800">
          <span className="text-xs font-semibold text-gray-400 uppercase">Class Avg Performance</span>
          <p className="text-3xl font-extrabold text-teal-400 mt-2">88.4%</p>
          <span className="text-xs text-teal-400 mt-1 block">+2.1% higher than Fall 2025</span>
        </div>
      </div>

      {/* Action Banners */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-panel p-6 rounded-2xl border-gray-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-lg flex items-center gap-2">
              <FileCheck className="h-5 w-5 text-teal-400" /> Submissions Pending Review
            </h3>
            <Link href="/teacher/grading" className="text-xs text-teal-400 hover:underline">
              Open Grading Suite
            </Link>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-white text-sm">Maya Lin</h4>
                <p className="text-xs text-gray-400">Raft Consensus Cluster • Plagiarism: 4.1%</p>
              </div>
              <Link
                href="/teacher/grading"
                className="px-3 py-1.5 rounded-lg bg-teal-500 text-gray-950 font-bold text-xs hover:bg-teal-400 transition-all"
              >
                Grade with Rubric
              </Link>
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border-gray-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-lg flex items-center gap-2">
              <QrCode className="h-5 w-5 text-emerald-400" /> Live Class QR Code Check-in
            </h3>
            <Link href="/teacher/attendance" className="text-xs text-emerald-400 hover:underline">
              Manage Attendance
            </Link>
          </div>

          <div className="p-6 rounded-xl bg-gray-900 border border-gray-800 text-center space-y-3">
            <p className="text-sm font-semibold text-white">CS-401 Lecture Session (10:00 AM)</p>
            <Link
              href="/teacher/attendance"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-gray-950 font-bold text-xs hover:bg-emerald-400 transition-all"
            >
              <QrCode className="h-4 w-4" /> Launch Dynamic QR Code Modal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
