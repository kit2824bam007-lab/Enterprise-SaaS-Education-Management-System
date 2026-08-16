'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  GraduationCap, 
  LayoutDashboard, 
  BookOpen, 
  FileCheck, 
  QrCode, 
  Users, 
  Bell, 
  LogOut 
} from 'lucide-react';

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/teacher/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/teacher/grading', label: 'Grading Suite', icon: FileCheck },
    { href: '/teacher/attendance', label: 'Attendance & QR', icon: QrCode },
    { href: '/teacher/students', label: 'Student Risk Radar', icon: Users },
  ];

  return (
    <div className="min-h-screen flex bg-[#0b0f19]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-800 glass-panel flex flex-col fixed inset-y-0 z-30">
        <div className="p-6 flex items-center gap-3 border-b border-gray-800">
          <div className="h-9 w-9 rounded-xl bg-teal-500 flex items-center justify-center text-gray-950 font-bold">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-bold text-white text-base leading-tight">EduPortal</h1>
            <span className="text-xs text-teal-400 font-semibold">Teacher Portal</span>
          </div>
        </div>

        <nav className="p-4 space-y-1.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-teal-400' : 'text-gray-500'}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/150?img=3"
              alt="Teacher Avatar"
              className="h-9 w-9 rounded-full border border-teal-500/30"
            />
            <div>
              <p className="text-sm font-semibold text-white">Dr. Sarah Chen</p>
              <p className="text-xs text-gray-500">CS Professor</p>
            </div>
          </div>
          <Link href="/login" className="text-gray-500 hover:text-red-400 transition-colors">
            <LogOut className="h-5 w-5" />
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="pl-64 flex-1 flex flex-col min-h-screen">
        <header className="h-16 border-b border-gray-800 glass-panel sticky top-0 z-20 px-8 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Teacher Command Center</h2>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold">
              CS-401 & DS-502
            </span>
          </div>
        </header>

        <main className="p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}
