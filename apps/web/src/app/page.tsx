'use client';

import Link from 'next/link';
import { 
  GraduationCap, 
  BrainCircuit, 
  ShieldCheck, 
  Users, 
  QrCode, 
  BarChart3, 
  ArrowRight, 
  BookOpen, 
  Sparkles,
  Lock
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 px-6 py-4 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#800020] flex items-center justify-center shadow-md shadow-maroon-900/10 text-white">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-[#800020]">
              EduPortal <span className="text-rose-700">Pro</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#features" className="hover:text-[#800020] transition-colors">Features</a>
            <a href="#student-auth" className="hover:text-[#800020] transition-colors">Student Role Auth</a>
            <a href="#ai-intelligence" className="hover:text-[#800020] transition-colors">AI Intelligence</a>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-[#800020] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/student/dashboard"
              className="px-5 py-2.5 rounded-xl bg-[#800020] text-white font-bold text-sm hover:bg-[#68001a] shadow-md shadow-maroon-900/10 transition-all"
            >
              Open Student Portal
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-6 overflow-hidden bg-gradient-to-b from-white via-rose-50/30 to-slate-50">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-rose-200/40 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100 border border-rose-200 text-[#800020] text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="h-4 w-4 text-[#800020]" /> White & Maroon Next-Gen EMS Platform
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight">
            The AI-Powered Operating System for <span className="gradient-text">Modern Education</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
            Empower Students, Teachers, and Administrators with real-time academic intelligence, automated grading, live QR attendance, and predictive risk analytics.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/student/dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#800020] text-white font-bold text-base hover:bg-[#68001a] shadow-lg shadow-maroon-900/20 flex items-center justify-center gap-3 transition-all"
            >
              Open Student Portal <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-slate-800 font-bold text-base hover:bg-slate-100 flex items-center justify-center gap-2 transition-all border border-slate-300 shadow-sm"
            >
              Role Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Role Access Section */}
      <section id="student-auth" className="py-12 px-6 border-y border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#800020]">
              Role-Based Authorization System
            </span>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">Student Role Authorization & Portal Testing</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/student/dashboard"
              className="p-6 rounded-2xl bg-rose-50/60 border-2 border-[#800020] flex items-center gap-4 shadow-sm hover:shadow-md transition-all"
            >
              <div className="h-12 w-12 rounded-xl bg-[#800020] flex items-center justify-center text-white font-bold shadow-xs">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full uppercase">Authorized Role</span>
                <h4 className="font-extrabold text-slate-900 text-lg">Student Portal</h4>
                <p className="text-xs text-slate-600 font-medium">Courses, QR Check-in, Exams & AI Insights</p>
              </div>
            </Link>

            <div
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4 opacity-80"
            >
              <div className="h-12 w-12 rounded-xl bg-slate-200 flex items-center justify-center text-slate-600">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full uppercase flex items-center gap-1 w-fit">
                  <Lock className="h-3 w-3" /> Teacher Role Only
                </span>
                <h4 className="font-bold text-slate-700 text-lg">Teacher Portal</h4>
                <p className="text-xs text-slate-500">Side-by-side Grading & Attendance QR</p>
              </div>
            </div>

            <div
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4 opacity-80"
            >
              <div className="h-12 w-12 rounded-xl bg-slate-200 flex items-center justify-center text-slate-600">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full uppercase flex items-center gap-1 w-fit">
                  <Lock className="h-3 w-3" /> Admin Role Only
                </span>
                <h4 className="font-bold text-slate-700 text-lg">Admin Portal</h4>
                <p className="text-xs text-slate-500">Bulk Users, System Audit & Analytics</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">
            Everything Required for <span className="gradient-text">Academic Excellence</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto font-medium">
            Architected for institutional scale handling 10,000+ concurrent users with zero latency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="h-12 w-12 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-[#800020]">
              <BrainCircuit className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">XGBoost At-Risk Analytics</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Early warning intelligence predicting student drop-out risks with 94%+ accuracy and automated intervention plans.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="h-12 w-12 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-[#800020]">
              <QrCode className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Dynamic QR & Geo Attendance</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Rotating HMAC security QR codes and camera-based student check-in with geo-location validation.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="h-12 w-12 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-[#800020]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">TF-IDF Plagiarism Engine</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Instant semantic similarity detection and automated BERT rubric feedback for submitted coursework.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10 px-6 mt-auto bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500 font-medium">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[#800020]" />
            <span className="font-bold text-[#800020]">EduPortal Pro SaaS • White & Maroon Theme</span>
          </div>
          <p>© 2026 EduPortal Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

