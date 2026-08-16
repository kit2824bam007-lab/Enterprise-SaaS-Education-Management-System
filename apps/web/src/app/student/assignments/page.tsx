'use client';

import { useState } from 'react';
import { 
  FileText, 
  UploadCloud, 
  CheckCircle2, 
  Clock, 
  ShieldAlert, 
  Sparkles, 
  X, 
  FileCheck,
  Send
} from 'lucide-react';

export default function StudentAssignmentsPage() {
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [submissionText, setSubmissionText] = useState('');
  const [fileAttached, setFileAttached] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const assignments = [
    {
      id: '77777777-7777-7777-7777-777777777771',
      title: 'Assignment 1: Distributed Raft Consensus Engine',
      course: 'CS-401: Advanced Distributed Systems',
      due: '2026-08-23 (7 days left)',
      maxScore: 100,
      status: 'pending',
      rubric: [
        { name: 'Leader Election Logic', points: 40 },
        { name: 'Log Replication & State Machine', points: 40 },
        { name: 'Fault Tolerance Unit Tests', points: 20 }
      ]
    },
    {
      id: '77777777-7777-7777-7777-777777777772',
      title: 'Lab 2: XGBoost Feature Engineering & Hyperparameters',
      course: 'DS-502: Applied Machine Learning',
      due: '2026-08-14',
      maxScore: 100,
      status: 'graded',
      score: 96.5,
      plagiarism: 2.5,
      feedback: 'Outstanding implementation! The feature scaling and cross-validation handled drift flawlessly.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate AI Plagiarism and Auto-Grading calculation
    setAnalysisResult({
      plagiarism_score: 3.2,
      plagiarism_flag: false,
      auto_feedback: 'High comprehension of Raft leader election terms and log compaction.',
      content_quality_score: 94.0,
      suggested_score: 95.0
    });
    setShowResultModal(true);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#800020]">Course Assignments</h1>
        <p className="text-sm text-slate-600 mt-1">Submit coursework, inspect rubrics, and view AI plagiarism checks.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Assignments Roster List */}
        <div className="lg:col-span-1 space-y-4">
          {assignments.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedAssignment(item)}
              className={`p-5 rounded-2xl bg-white border cursor-pointer transition-all ${
                selectedAssignment?.id === item.id ? 'border-[#800020] bg-rose-50/50 shadow-sm' : 'border-slate-200 hover:border-rose-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#800020]">{item.course}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  item.status === 'graded' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {item.status === 'graded' ? `Graded: ${item.score}/100` : 'Pending'}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-2">{item.title}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
                <Clock className="h-3.5 w-3.5 text-slate-400" /> Due: {item.due}
              </p>
            </div>
          ))}
        </div>

        {/* Selected Assignment Detail & Submission Portal */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          {selectedAssignment ? (
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-extrabold text-[#800020]">{selectedAssignment.title}</h2>
                  <span className="text-sm font-semibold text-slate-500">Max Score: {selectedAssignment.maxScore} pts</span>
                </div>
                <p className="text-xs text-rose-700 font-bold mt-1">{selectedAssignment.course}</p>
              </div>

              {/* Rubric Breakdown */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Evaluation Rubric</h4>
                <div className="grid grid-cols-3 gap-3">
                  {selectedAssignment.rubric?.map((r: any, i: number) => (
                    <div key={i} className="p-3 rounded-lg bg-white border border-slate-200 text-center shadow-xs">
                      <span className="text-xs text-slate-500 block">{r.name}</span>
                      <span className="text-sm font-bold text-[#800020]">{r.points} pts</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submission Form */}
              {selectedAssignment.status === 'pending' ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Submission Writeup & Implementation Notes
                    </label>
                    <textarea
                      rows={5}
                      value={submissionText}
                      onChange={(e) => setSubmissionText(e.target.value)}
                      placeholder="Paste your implementation documentation or code summary here..."
                      className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#800020] focus:ring-1 focus:ring-[#800020] text-sm"
                      required
                    />
                  </div>

                  {/* Drag and Drop File Upload */}
                  <div
                    onClick={() => setFileAttached(!fileAttached)}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                      fileAttached ? 'border-[#800020] bg-rose-50/50' : 'border-slate-300 hover:border-rose-300 bg-slate-50/50'
                    }`}
                  >
                    <UploadCloud className={`h-8 w-8 mx-auto mb-2 ${fileAttached ? 'text-[#800020]' : 'text-slate-400'}`} />
                    <p className="text-sm font-semibold text-slate-800">
                      {fileAttached ? 'raft-cluster-alex.zip (2.4 MB) attached' : 'Drag & drop project archive or click to upload'}
                    </p>
                    <span className="text-xs text-slate-500 mt-1 block">Supports ZIP, PDF, DOCX, PNG (Max 50MB)</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#800020] text-white font-bold text-sm hover:bg-[#68001a] shadow-md shadow-maroon-900/10 flex items-center justify-center gap-2 transition-all"
                  >
                    <Send className="h-4 w-4" /> Submit Assignment & Run AI Audit
                  </button>
                </form>
              ) : (
                <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" /> Submission Graded & Verified
                  </div>
                  <p className="text-sm text-slate-700">Grade: <span className="font-extrabold text-slate-900 text-lg">{selectedAssignment.score} / 100</span></p>
                  <p className="text-xs text-slate-600 italic">Teacher Feedback: "{selectedAssignment.feedback}"</p>
                  <span className="text-xs text-emerald-700 block font-mono font-bold">Plagiarism Score: {selectedAssignment.plagiarism}% (Verified Clean)</span>
                </div>
              )}
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center text-slate-400">
              <FileText className="h-10 w-10 mb-2 opacity-50" />
              <p>Select an assignment from the list to view details and submit.</p>
            </div>
          )}
        </div>
      </div>

      {/* AI Audit Result Modal */}
      {showResultModal && analysisResult && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white max-w-lg w-full p-6 rounded-2xl border border-slate-200 space-y-6 relative shadow-2xl animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setShowResultModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-[#800020]">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#800020] text-lg">AI Plagiarism & Quality Audit</h3>
                <p className="text-xs text-slate-500 font-medium">TF-IDF Vector Similarity Engine v2.0</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <span className="text-xs text-slate-500 block mb-1">Plagiarism Score</span>
                <span className="text-2xl font-extrabold text-emerald-600">{analysisResult.plagiarism_score}%</span>
                <span className="text-[10px] text-slate-500 block mt-1 font-semibold">Clean & Original</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <span className="text-xs text-slate-500 block mb-1">AI Suggested Score</span>
                <span className="text-2xl font-extrabold text-[#800020]">{analysisResult.suggested_score} / 100</span>
                <span className="text-[10px] text-slate-500 block mt-1 font-semibold">Pending Teacher Final Review</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200 space-y-1">
              <span className="text-xs font-bold text-[#800020] uppercase tracking-wider">Automated Feedback</span>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">{analysisResult.auto_feedback}</p>
            </div>

            <button
              onClick={() => setShowResultModal(false)}
              className="w-full py-3 rounded-xl bg-[#800020] text-white font-bold text-sm hover:bg-[#68001a] transition-all shadow-md shadow-maroon-900/10"
            >
              Done & Return to Assignments
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

