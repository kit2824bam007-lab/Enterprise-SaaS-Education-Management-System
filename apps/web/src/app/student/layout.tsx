'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  GraduationCap, 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  QrCode, 
  Award, 
  BrainCircuit, 
  Bell, 
  LogOut,
  UserCheck,
  ShieldCheck,
  ShieldAlert,
  ChevronDown,
  CheckCircle2,
  Lock
} from 'lucide-react';

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState<string>('student');
  const [isAuthChecked, setIsAuthChecked] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>('student@eduportal.com');
  const [showRoleMenu, setShowRoleMenu] = useState<boolean>(false);

  useEffect(() => {
    // Read session role from localStorage or default to student
    const storedRole = localStorage.getItem('eduportal_role') || 'student';
    const storedEmail = localStorage.getItem('eduportal_email') || 'student@eduportal.com';
    setRole(storedRole);
    setUserEmail(storedEmail);
    setIsAuthChecked(true);
  }, []);

  const handleRoleChange = (newRole: string) => {
    setRole(newRole);
    localStorage.setItem('eduportal_role', newRole);
    if (newRole === 'student') {
      localStorage.setItem('eduportal_email', 'student@eduportal.com');
      setUserEmail('student@eduportal.com');
    } else if (newRole === 'teacher') {
      localStorage.setItem('eduportal_email', 'teacher@eduportal.com');
      setUserEmail('teacher@eduportal.com');
    } else if (newRole === 'admin') {
      localStorage.setItem('eduportal_email', 'admin@eduportal.com');
      setUserEmail('admin@eduportal.com');
    }
    setShowRoleMenu(false);
  };

  const navItems = [
    { href: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/student/courses', label: 'My Courses', icon: BookOpen },
    { href: '/student/assignments', label: 'Assignments', icon: FileText },
    { href: '/student/attendance', label: 'Attendance', icon: QrCode },
    { href: '/student/exams', label: 'Online Exams', icon: UserCheck },
    { href: '/student/grades', label: 'Grades & Transcript', icon: Award },
    { href: '/student/ai-insights', label: 'AI Insights', icon: BrainCircuit },
  ];

  // Authorization Check Logic:
  // ONLY Student role is authorized to access student portal routes
  const isStudentAuthorized = role === 'student';

  if (!isAuthChecked) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-[#800020] font-semibold">
          <GraduationCap className="h-6 w-6 animate-bounce" />
          <span>Verifying Student Role Authorization...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 shadow-sm flex flex-col fixed inset-y-0 z-30">
        <div className="p-6 flex items-center gap-3 border-b border-slate-100">
          <div className="h-10 w-10 rounded-xl bg-[#800020] flex items-center justify-center text-white font-bold shadow-md shadow-maroon-900/10">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-bold text-[#800020] text-base leading-tight">EduPortal</h1>
            <span className="text-xs text-rose-700 font-bold tracking-wide">Student Portal</span>
          </div>
        </div>

        <nav className="p-4 space-y-1 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-rose-50 text-[#800020] border border-rose-200/80 shadow-sm'
                    : 'text-slate-600 hover:text-[#800020] hover:bg-slate-100/80'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-[#800020]' : 'text-slate-400'}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User Info & Authorization Status Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/60">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2.5">
              <img
                src="https://i.pravatar.cc/150?img=5"
                alt="Student Avatar"
                className="h-8 w-8 rounded-full border border-rose-200"
              />
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-slate-800 truncate">Alex Rivera</p>
                <p className="text-[10px] text-slate-500 font-mono">ID: STU-2026-904</p>
              </div>
            </div>
            <Link href="/login" className="text-slate-400 hover:text-[#800020] transition-colors p-1" title="Sign Out">
              <LogOut className="h-4 w-4" />
            </Link>
          </div>

          <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 font-medium">Role Auth:</span>
            <span className={`font-bold flex items-center gap-1 ${isStudentAuthorized ? 'text-emerald-700' : 'text-rose-700'}`}>
              {isStudentAuthorized ? <CheckCircle2 className="h-3 w-3 text-emerald-600" /> : <ShieldAlert className="h-3 w-3 text-rose-600" />}
              {isStudentAuthorized ? 'Student Passed' : 'Role Denied'}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="pl-64 flex-1 flex flex-col min-h-screen">
        {/* Top Navbar */}
        <header className="h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-20 px-8 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-extrabold text-[#800020]">Student Dashboard & Services</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-rose-100 border border-rose-200 text-[#800020] text-xs font-bold">
              White & Maroon Edition
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Interactive Role Switcher & Authorization Checker */}
            <div className="relative">
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-2 transition-all ${
                  isStudentAuthorized
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                    : 'bg-rose-50 border-rose-300 text-rose-800 hover:bg-rose-100'
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Role: <strong className="uppercase">{role}</strong></span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {showRoleMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in duration-150">
                  <div className="px-3 py-2 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Role-Based Auth Simulator
                  </div>
                  <button
                    onClick={() => handleRoleChange('student')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between ${
                      role === 'student' ? 'bg-rose-50 text-[#800020] font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>Student Role (Authorized)</span>
                    {role === 'student' && <CheckCircle2 className="h-4 w-4 text-[#800020]" />}
                  </button>
                  <button
                    onClick={() => handleRoleChange('teacher')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between ${
                      role === 'teacher' ? 'bg-rose-50 text-[#800020] font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>Teacher Role (Unauthorized)</span>
                    {role === 'teacher' && <Lock className="h-4 w-4 text-rose-600" />}
                  </button>
                  <button
                    onClick={() => handleRoleChange('admin')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between ${
                      role === 'admin' ? 'bg-rose-50 text-[#800020] font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>Admin Role (Unauthorized)</span>
                    {role === 'admin' && <Lock className="h-4 w-4 text-rose-600" />}
                  </button>
                </div>
              )}
            </div>

            <button className="relative p-2 rounded-lg text-slate-500 hover:text-[#800020] hover:bg-slate-100 transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#800020] animate-pulse" />
            </button>
            <span className="px-3 py-1 rounded-full bg-[#800020] text-white text-xs font-bold shadow-sm">
              Fall 2026
            </span>
          </div>
        </header>

        {/* Page Content with Authorization Guard */}
        <main className="p-8 flex-1">
          {isStudentAuthorized ? (
            children
          ) : (
            /* Student Role Authorization Denied Screen */
            <div className="max-w-2xl mx-auto my-12 bg-white p-8 rounded-2xl border-2 border-rose-300 shadow-xl space-y-6 text-center">
              <div className="h-16 w-16 rounded-2xl bg-rose-100 border border-rose-300 text-rose-800 flex items-center justify-center mx-auto shadow-inner">
                <ShieldAlert className="h-10 w-10" />
              </div>

              <div>
                <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider">
                  403 Forbidden • Role Authorization Check Failed
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-3">
                  Student Access Authorization Required
                </h2>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  Only users with the <strong className="text-[#800020]">Student Role</strong> are authorized to open and view student portal resources.
                  Your active session is currently set to role <strong className="text-rose-700 uppercase font-mono">[{role}]</strong>.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2 text-slate-600">
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <UserCheck className="h-4 w-4 text-[#800020]" /> Student Authorization Check Diagnostics:
                </div>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Route: <code className="text-[#800020] font-mono">{pathname}</code></li>
                  <li>Required Role: <code className="text-emerald-700 font-bold">student</code></li>
                  <li>Current Account: <code className="text-slate-800">{userEmail}</code></li>
                  <li>Status: <span className="text-rose-700 font-bold">Denied (Non-student role detected)</span></li>
                </ul>
              </div>

              <div className="flex items-center justify-center gap-4 pt-2">
                <button
                  onClick={() => handleRoleChange('student')}
                  className="px-6 py-3 rounded-xl bg-[#800020] text-white font-bold text-sm hover:bg-[#68001a] shadow-lg shadow-maroon-900/20 transition-all flex items-center gap-2"
                >
                  <ShieldCheck className="h-4 w-4" /> Switch & Authorize as Student
                </button>
                <Link
                  href="/login"
                  className="px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold text-sm hover:bg-slate-200 transition-all"
                >
                  Back to Sign In
                </Link>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

