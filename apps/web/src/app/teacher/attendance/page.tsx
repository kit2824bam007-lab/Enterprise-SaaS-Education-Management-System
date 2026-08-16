'use client';

import { useState } from 'react';
import { QrCode, CheckCircle2, XCircle, RefreshCw, X } from 'lucide-react';

export default function TeacherAttendancePage() {
  const [showQRModal, setShowQRModal] = useState(false);
  const [scannedStudentsCount, setScannedStudentsCount] = useState(24);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Class Attendance & Dynamic QR Generator</h1>
          <p className="text-sm text-gray-400 mt-1">Generate dynamic rotating QR codes for live student check-in.</p>
        </div>

        <button
          onClick={() => setShowQRModal(true)}
          className="px-6 py-3 rounded-xl bg-emerald-500 text-gray-950 font-bold text-sm hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all"
        >
          <QrCode className="h-5 w-5" /> Launch Live Class QR Display
        </button>
      </div>

      {/* Roster Attendance Table */}
      <div className="glass-panel p-6 rounded-2xl border-gray-800 space-y-4">
        <h3 className="font-bold text-white text-lg">CS-401 Live Attendance Roster (Today)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-xs uppercase">
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Check-in Time</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              <tr className="hover:bg-gray-900/40">
                <td className="py-3.5 px-4 text-white font-medium flex items-center gap-2">
                  <img src="https://i.pravatar.cc/150?img=5" className="h-7 w-7 rounded-full" /> Alex Rivera
                </td>
                <td className="py-3.5 px-4 text-gray-400 text-xs font-mono">student@eduportal.com</td>
                <td className="py-3.5 px-4 text-gray-300 text-xs">10:01 AM</td>
                <td className="py-3.5 px-4 text-emerald-400 text-xs font-bold">QR Camera Scan</td>
                <td className="py-3.5 px-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                    PRESENT
                  </span>
                </td>
              </tr>

              <tr className="hover:bg-gray-900/40">
                <td className="py-3.5 px-4 text-white font-medium flex items-center gap-2">
                  <img src="https://i.pravatar.cc/150?img=6" className="h-7 w-7 rounded-full" /> Maya Lin
                </td>
                <td className="py-3.5 px-4 text-gray-400 text-xs font-mono">student2@eduportal.com</td>
                <td className="py-3.5 px-4 text-gray-300 text-xs">10:02 AM</td>
                <td className="py-3.5 px-4 text-emerald-400 text-xs font-bold">QR Camera Scan</td>
                <td className="py-3.5 px-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                    PRESENT
                  </span>
                </td>
              </tr>

              <tr className="hover:bg-gray-900/40">
                <td className="py-3.5 px-4 text-white font-medium flex items-center gap-2">
                  <img src="https://i.pravatar.cc/150?img=7" className="h-7 w-7 rounded-full" /> Jordan Smyth
                </td>
                <td className="py-3.5 px-4 text-gray-400 text-xs font-mono">student3@eduportal.com</td>
                <td className="py-3.5 px-4 text-gray-500 text-xs">--</td>
                <td className="py-3.5 px-4 text-gray-500 text-xs">--</td>
                <td className="py-3.5 px-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-red-500/10 text-red-400 text-xs font-bold">
                    ABSENT
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic QR Code Modal */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="glass-panel max-w-lg w-full p-8 rounded-3xl border-gray-800 text-center space-y-6 relative">
            <button onClick={() => setShowQRModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <X className="h-6 w-6" />
            </button>

            <h3 className="font-extrabold text-white text-2xl">CS-401 Live Attendance Check-in</h3>
            <p className="text-xs text-gray-400">Students point their phone camera at this screen to check in</p>

            {/* Simulated Live Rotating QR Code */}
            <div className="h-64 w-64 bg-white p-4 rounded-2xl mx-auto flex items-center justify-center border-4 border-emerald-400 shadow-2xl shadow-emerald-500/30 relative">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=EDUPORTAL_LIVE_TOKEN_2026_9081"
                alt="Live QR Token"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex items-center justify-center gap-2 text-xs font-mono text-emerald-400 animate-pulse">
              <RefreshCw className="h-3.5 w-3.5 animate-spin" /> HMAC Security Token Rotating Every 30 Seconds
            </div>

            <div className="p-4 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-between text-xs">
              <span className="text-gray-400">Total Scanned Today:</span>
              <span className="font-bold text-emerald-400 text-sm">{scannedStudentsCount} / 30 Students</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
