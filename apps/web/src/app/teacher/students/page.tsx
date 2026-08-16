'use client';

import { useState } from 'react';
import { Users, AlertTriangle, Send, BrainCircuit, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function TeacherStudentsPage() {
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [interventionSent, setInterventionSent] = useState(false);

  const students = [
    {
      id: '44444444-4444-4444-4444-444444444443',
      name: 'Jordan Smyth',
      email: 'student3@eduportal.com',
      riskLevel: 'high',
      attendance: 68.5,
      assignmentAvg: 62.0,
      factor: 'Low attendance rate (68.5%) in CS-401 over last 14 days.',
      intervention: 'Schedule 1-on-1 counseling session and recommend reviewing Raft lecture recordings.'
    },
    {
      id: '44444444-4444-4444-4444-444444444441',
      name: 'Alex Rivera',
      email: 'student@eduportal.com',
      riskLevel: 'low',
      attendance: 98.0,
      assignmentAvg: 96.5,
      factor: 'Top 5% score in Raft Consensus implementation with high code quality.',
      intervention: 'Encourage student to join the Cloud Systems Research peer study group as a peer mentor.'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Student Academic Risk Radar</h1>
        <p className="text-sm text-gray-400 mt-1">AI XGBoost model telemetry identifying at-risk students and recommending interventions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border-gray-800 space-y-4">
          <h3 className="font-bold text-white text-lg">Student Roster Risk Assessment</h3>
          <div className="space-y-3">
            {students.map((student) => (
              <div
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                  student.riskLevel === 'high'
                    ? 'bg-red-500/5 border-red-500/30 hover:border-red-500'
                    : 'bg-gray-900/60 border-gray-800 hover:border-teal-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white text-base">{student.name}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold uppercase ${
                    student.riskLevel === 'high' ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'
                  }`}>
                    {student.riskLevel} Risk
                  </span>
                </div>
                <p className="text-xs text-gray-400">{student.factor}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Student Detail & Intervention Action */}
        <div className="glass-panel p-6 rounded-2xl border-gray-800 space-y-6">
          {selectedStudent ? (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-white text-xl">{selectedStudent.name}</h3>
                <p className="text-xs text-gray-400 font-mono">{selectedStudent.email}</p>
              </div>

              <div className="p-4 rounded-xl bg-gray-900 border border-gray-800 space-y-2">
                <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider">AI Suggested Intervention</span>
                <p className="text-xs text-gray-300 leading-relaxed">{selectedStudent.intervention}</p>
              </div>

              {!interventionSent ? (
                <button
                  onClick={() => setInterventionSent(true)}
                  className="w-full py-3 rounded-xl bg-teal-500 text-gray-950 font-bold text-xs hover:bg-teal-400 flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="h-4 w-4" /> Send Intervention Message to Student
                </button>
              ) : (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold text-center flex items-center justify-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Intervention Notification Sent
                </div>
              )}
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center text-gray-500">
              <Users className="h-10 w-10 mb-2 opacity-50" />
              <p className="text-xs">Select a student from the roster to inspect AI telemetry and send intervention.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
