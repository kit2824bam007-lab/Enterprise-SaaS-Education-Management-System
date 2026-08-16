'use client';

import { useState } from 'react';
import { ShieldCheck, Eye, Download, X } from 'lucide-react';

export default function AdminAuditLogsPage() {
  const [selectedLog, setSelectedLog] = useState<any>(null);

  const logs = [
    {
      id: '1001',
      user: 'Dr. Sarah Chen',
      action: 'UPDATE',
      entity: 'grades',
      entityId: 'sub_88888888',
      ip: '192.168.1.45',
      time: '2026-08-16 10:14:22 UTC',
      oldValues: { score: 90.0, feedback: 'Good job' },
      newValues: { score: 96.5, feedback: 'Outstanding implementation! Heartbeat randomization handled edge cases.' }
    },
    {
      id: '1002',
      user: 'Elena Rostova',
      action: 'INSERT',
      entity: 'users',
      entityId: 'user_44444444',
      ip: '192.168.1.10',
      time: '2026-08-16 09:30:10 UTC',
      oldValues: {},
      newValues: { email: 'student3@eduportal.com', role: 'student', is_active: true }
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">System Audit Trail</h1>
        <p className="text-sm text-gray-400 mt-1">Immutable PostgreSQL database activity log tracking mutations with before/after diffs.</p>
      </div>

      <div className="glass-panel p-6 rounded-2xl border-gray-800 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-xs uppercase">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Target Entity</th>
                <th className="py-3 px-4">IP Address</th>
                <th className="py-3 px-4">Diff Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-900/40">
                  <td className="py-3.5 px-4 font-mono text-xs text-gray-400">{log.time}</td>
                  <td className="py-3.5 px-4 text-white font-semibold">{log.user}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                      log.action === 'INSERT' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'
                    }`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-gray-300">{log.entity} ({log.entityId})</td>
                  <td className="py-3.5 px-4 text-xs text-gray-500 font-mono">{log.ip}</td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => setSelectedLog(log)}
                      className="px-3 py-1 rounded-lg bg-gray-800 text-gray-300 hover:text-white text-xs flex items-center gap-1 font-semibold"
                    >
                      <Eye className="h-3.5 w-3.5" /> Inspect Diff
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* JSON Diff Inspection Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="glass-panel max-w-lg w-full p-6 rounded-2xl border-gray-800 space-y-4 relative">
            <button onClick={() => setSelectedLog(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>

            <h3 className="font-bold text-white text-lg">Audit Log Mutation Diff</h3>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <span className="text-red-400 font-bold block mb-1">-[OLD VALUES]</span>
                <pre className="p-3 rounded-xl bg-gray-950 border border-gray-800 text-red-300 overflow-x-auto">
                  {JSON.stringify(selectedLog.oldValues, null, 2)}
                </pre>
              </div>

              <div>
                <span className="text-emerald-400 font-bold block mb-1">+[NEW VALUES]</span>
                <pre className="p-3 rounded-xl bg-gray-950 border border-gray-800 text-emerald-300 overflow-x-auto">
                  {JSON.stringify(selectedLog.newValues, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
