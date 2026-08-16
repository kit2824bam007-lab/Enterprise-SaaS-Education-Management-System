'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  GraduationCap, 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  ShieldCheck, 
  Settings, 
  LogOut 
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
    { href: '/admin/users', label: 'User Management', icon: Users },
    { href: '/admin/reports', label: 'Reports & Analytics', icon: BarChart3 },
    { href: '/admin/audit-logs', label: 'Audit Trail', icon: ShieldCheck },
    { href: '/admin/settings', label: 'Institution Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex bg-[#0b0f19]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-800 glass-panel flex flex-col fixed inset-y-0 z-30">
        <div className="p-6 flex items-center gap-3 border-b border-gray-800">
          <div className="h-9 w-9 rounded-xl bg-blue-500 flex items-center justify-center text-gray-950 font-bold">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-bold text-white text-base leading-tight">EduPortal</h1>
            <span className="text-xs text-blue-400 font-semibold">Super Admin Portal</span>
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
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-blue-400' : 'text-gray-500'}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/150?img=1"
              alt="Admin Avatar"
              className="h-9 w-9 rounded-full border border-blue-500/30"
            />
            <div>
              <p className="text-sm font-semibold text-white">Elena Rostova</p>
              <p className="text-xs text-gray-500">Super Administrator</p>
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
          <h2 className="text-lg font-bold text-white">Stanford Institute of Technology</h2>
          <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold font-mono">
            Enterprise Tier • 10,000 Seats
          </span>
        </header>

        <main className="p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}
