'use client';

import { useState } from 'react';
import { 
  QrCode, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Camera, 
  ScanLine, 
  Sparkles, 
  X 
} from 'lucide-react';

export default function StudentAttendancePage() {
  const [showScanner, setShowScanner] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);

  const attendanceLog = [
    { date: '2026-08-16', course: 'CS-401: Advanced Distributed Systems', time: '10:01 AM', status: 'present', method: 'qr_scan' },
    { date: '2026-08-15', course: 'CS-401: Advanced Distributed Systems', time: '10:00 AM', status: 'present', method: 'qr_scan' },
    { date: '2026-08-14', course: 'DS-502: Applied Machine Learning', time: '02:14 PM', status: 'late', method: 'manual' },
    { date: '2026-08-12', course: 'CS-401: Advanced Distributed Systems', time: '10:03 AM', status: 'present', method: 'qr_scan' },
  ];

  const handleSimulateScan = () => {
    setTimeout(() => {
      setScanSuccess(true);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#800020]">Attendance Tracking</h1>
          <p className="text-sm text-slate-600 mt-1 font-medium">View attendance statistics and scan teacher QR code for live check-in.</p>
        </div>

        <button
          onClick={() => { setShowScanner(true); setScanSuccess(false); handleSimulateScan(); }}
          className="px-5 py-3 rounded-xl bg-[#800020] text-white font-bold text-sm hover:bg-[#68001a] shadow-md shadow-maroon-900/10 flex items-center gap-2 transition-all"
        >
          <Camera className="h-5 w-5" /> Scan Class QR Code
        </button>
      </div>

      {/* Course Stats Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">CS-401 Distributed Systems</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-extrabold text-[#800020]">98.0%</span>
            <span className="text-xs text-slate-500 font-semibold">14/14 Sessions</span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">DS-502 Machine Learning</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-extrabold text-[#800020]">92.5%</span>
            <span className="text-xs text-slate-500 font-semibold">12/13 Sessions</span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Overall Institutional Threshold</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-extrabold text-slate-900">96.8%</span>
            <span className="text-xs text-emerald-700 font-bold">Target &gt; 75.0%</span>
          </div>
        </div>
      </div>

      {/* Attendance History Roster */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-extrabold text-[#800020] text-lg">Recent Check-in Logs</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Course Name</th>
                <th className="py-3 px-4">Check-in Time</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {attendanceLog.map((log, index) => (
                <tr key={index} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 text-slate-900 font-mono text-xs font-semibold">{log.date}</td>
                  <td className="py-3.5 px-4 text-slate-800 font-bold">{log.course}</td>
                  <td className="py-3.5 px-4 text-slate-500 text-xs font-medium">{log.time}</td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 border border-rose-200 text-[#800020]">
                      <QrCode className="h-3 w-3 text-[#800020]" /> QR Scan
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      log.status === 'present' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {log.status === 'present' ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                      {log.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live QR Camera Scanner Modal */}
      {showScanner && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white max-w-md w-full p-6 rounded-2xl border border-slate-200 space-y-6 relative text-center shadow-2xl">
            <button
              onClick={() => setShowScanner(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="font-extrabold text-[#800020] text-lg">Scan Class QR Code</h3>

            {!scanSuccess ? (
              <div className="relative h-64 bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden flex flex-col items-center justify-center">
                <ScanLine className="h-16 w-16 text-rose-400 animate-pulse" />
                <div className="absolute inset-x-8 top-1/2 border-t-2 border-rose-500 shadow-lg shadow-rose-500/50 animate-bounce" />
                <p className="text-xs text-slate-300 mt-4 font-medium">Point your camera at the teacher's projector screen</p>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-4">
                <CheckCircle2 className="h-16 w-16 text-emerald-600 mx-auto" />
                <h4 className="font-extrabold text-slate-900 text-xl">Check-in Verified!</h4>
                <p className="text-xs text-slate-600 font-medium">CS-401: Advanced Distributed Systems • {new Date().toLocaleTimeString()}</p>
                <button
                  onClick={() => setShowScanner(false)}
                  className="w-full py-2.5 rounded-xl bg-[#800020] text-white font-bold text-sm shadow-md"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
