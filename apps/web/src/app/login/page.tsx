'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GraduationCap, Mail, Lock, ShieldCheck, ArrowRight, UserCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('student@eduportal.com');
  const [password, setPassword] = useState('Password123!');
  const [showMFA, setShowMFA] = useState(false);
  const [mfaCode, setMfaCode] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    let userRole = 'student';
    if (email.includes('teacher')) {
      userRole = 'teacher';
    } else if (email.includes('admin')) {
      userRole = 'admin';
    }

    localStorage.setItem('eduportal_role', userRole);
    localStorage.setItem('eduportal_email', email);

    if (userRole === 'student') {
      setShowMFA(true);
    } else if (userRole === 'teacher') {
      router.push('/teacher/dashboard');
    } else {
      router.push('/admin/dashboard');
    }
  };

  const handleVerifyMFA = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('eduportal_role', 'student');
    localStorage.setItem('eduportal_email', email);
    router.push('/student/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-rose-200/30 blur-[100px] rounded-full pointer-events-none" />

      <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-slate-200 relative z-10 shadow-2xl space-y-6">
        <div className="text-center">
          <div className="h-12 w-12 rounded-2xl bg-[#800020] flex items-center justify-center mx-auto mb-3 shadow-md shadow-maroon-900/10 text-white">
            <GraduationCap className="h-7 w-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#800020]">Welcome back</h2>
          <p className="text-xs text-slate-500 font-medium mt-1">Sign in to access your EduPortal Pro workspace</p>
        </div>

        {/* Quick Fill Role Selection */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-xs">
          <span className="text-slate-600 font-bold">Role Session:</span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => { setEmail('student@eduportal.com'); setPassword('Password123!'); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                email.includes('student') ? 'bg-[#800020] text-white shadow-xs' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              Student
            </button>
            <button
              onClick={() => { setEmail('teacher@eduportal.com'); setPassword('Password123!'); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                email.includes('teacher') ? 'bg-[#800020] text-white shadow-xs' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              Teacher
            </button>
            <button
              onClick={() => { setEmail('admin@eduportal.com'); setPassword('Password123!'); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                email.includes('admin') ? 'bg-[#800020] text-white shadow-xs' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              Admin
            </button>
          </div>
        </div>

        {!showMFA ? (
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-5 w-5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#800020] text-sm font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <Link href="#" className="text-xs text-[#800020] font-semibold hover:underline">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-5 w-5 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#800020] text-sm font-medium"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#800020] text-white font-bold text-sm hover:bg-[#68001a] shadow-md shadow-maroon-900/10 flex items-center justify-center gap-2 transition-all"
            >
              Sign In to Portal <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyMFA} className="space-y-5">
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-center space-y-1">
              <ShieldCheck className="h-8 w-8 text-[#800020] mx-auto mb-1" />
              <h3 className="font-extrabold text-[#800020] text-sm">Student Role MFA Authorization</h3>
              <p className="text-xs text-slate-600 font-medium">Enter 6-digit TOTP code to authorize Student Session</p>
            </div>

            <div>
              <input
                type="text"
                maxLength={6}
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value)}
                placeholder="123456"
                className="w-full text-center tracking-[0.5em] text-2xl py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-300 focus:outline-none focus:border-[#800020] font-mono font-bold"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#800020] text-white font-bold text-sm hover:bg-[#68001a] shadow-md shadow-maroon-900/10 transition-all flex items-center justify-center gap-2"
            >
              <UserCheck className="h-4 w-4" /> Verify & Open Student Portal
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

