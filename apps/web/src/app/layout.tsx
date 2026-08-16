import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EduPortal Pro - Enterprise Education Management System',
  description: 'Multi-tenant Education Management System (EMS) with integrated AI Academic Intelligence, real-time proctoring, and automated grading.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
