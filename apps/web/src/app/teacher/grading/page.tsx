'use client';

import { useState } from 'react';
import { 
  FileCheck, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  Send,
  Sliders,
  FileText
} from 'lucide-react';

export default function TeacherGradingPage() {
  const [rubricScores, setRubricScores] = useState({
    leaderElection: 40,
    logReplication: 38.5,
    unitTests: 18,
  });

  const [feedback, setFeedback] = useState(
    'Outstanding implementation! The heartbeat timer randomization and term comparison logic handled edge cases flawlessly.'
  );

  const [published, setPublished] = useState(false);

  const calculatedTotal = Object.values(rubricScores).reduce((a, b) => a + b, 0);

  const handlePublishGrade = (e: React.FormEvent) => {
    e.preventDefault();
    setPublished(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Side-by-Side Grading Suite</h1>
          <p className="text-sm text-gray-400 mt-1">Review student submissions alongside rubric scoring and AI assistance.</p>
        </div>

        <span className="px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold">
          Submission 1 of 14
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Panel: Student Submission View */}
        <div className="glass-panel p-6 rounded-2xl border-gray-800 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-800 pb-4">
            <div>
              <h3 className="font-bold text-white text-base">Alex Rivera</h3>
              <p className="text-xs text-gray-400">Assignment 1: Distributed Raft Consensus Engine</p>
            </div>
            <div className="text-right">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                Plagiarism: 2.5% Clean
              </span>
              <span className="text-xs text-gray-500 block mt-1 font-mono">Submitted: 1 day ago</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 font-mono text-xs text-gray-300 space-y-3 overflow-y-auto max-h-[450px]">
            <p className="text-emerald-400">// Raft Consensus Node implementation snippet</p>
            <p>class RaftNode &#123;</p>
            <p className="pl-4">private currentTerm: number = 0;</p>
            <p className="pl-4">private state: 'FOLLOWER' | 'CANDIDATE' | 'LEADER' = 'FOLLOWER';</p>
            <p className="pl-4">private electionTimeout: NodeJS.Timeout;</p>
            <br />
            <p className="pl-4">private resetElectionTimeout() &#123;</p>
            <p className="pl-8">clearTimeout(this.electionTimeout);</p>
            <p className="pl-8">const randomizedDelay = Math.floor(Math.random() * 150) + 150;</p>
            <p className="pl-8">this.electionTimeout = setTimeout(() =&gt; this.startElection(), randomizedDelay);</p>
            <p className="pl-4">&#125;</p>
            <p>&#125;</p>
          </div>
        </div>

        {/* Right Panel: Rubric & Feedback Suite */}
        <div className="glass-panel p-6 rounded-2xl border-gray-800 space-y-6">
          <div className="p-4 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-between">
            <div className="flex items-center gap-2 text-teal-400 font-bold text-sm">
              <Sparkles className="h-5 w-5" /> AI Score Recommendation
            </div>
            <span className="text-lg font-bold text-white">{calculatedTotal} / 100.0</span>
          </div>

          {!published ? (
            <form onSubmit={handlePublishGrade} className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Rubric Evaluation</h4>

                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-white block">Leader Election Logic</span>
                      <span className="text-[10px] text-gray-400">Max 40 pts</span>
                    </div>
                    <input
                      type="number"
                      max={40}
                      value={rubricScores.leaderElection}
                      onChange={(e) => setRubricScores({ ...rubricScores, leaderElection: parseFloat(e.target.value) || 0 })}
                      className="w-20 px-3 py-1.5 rounded-lg bg-gray-950 border border-gray-800 text-white font-bold text-sm text-center"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-white block">Log Replication & State Machine</span>
                      <span className="text-[10px] text-gray-400">Max 40 pts</span>
                    </div>
                    <input
                      type="number"
                      max={40}
                      value={rubricScores.logReplication}
                      onChange={(e) => setRubricScores({ ...rubricScores, logReplication: parseFloat(e.target.value) || 0 })}
                      className="w-20 px-3 py-1.5 rounded-lg bg-gray-950 border border-gray-800 text-white font-bold text-sm text-center"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-white block">Fault Tolerance Unit Tests</span>
                      <span className="text-[10px] text-gray-400">Max 20 pts</span>
                    </div>
                    <input
                      type="number"
                      max={20}
                      value={rubricScores.unitTests}
                      onChange={(e) => setRubricScores({ ...rubricScores, unitTests: parseFloat(e.target.value) || 0 })}
                      className="w-20 px-3 py-1.5 rounded-lg bg-gray-950 border border-gray-800 text-white font-bold text-sm text-center"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                  Written Feedback for Student
                </label>
                <textarea
                  rows={3}
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="w-full p-3 rounded-xl bg-gray-900 border border-gray-800 text-white text-xs focus:outline-none focus:border-teal-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-teal-500 text-gray-950 font-bold text-sm hover:bg-teal-400 shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 transition-all"
              >
                <Send className="h-4 w-4" /> Save & Publish Grade
              </button>
            </form>
          ) : (
            <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
              <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto" />
              <h3 className="font-bold text-white text-lg">Grade Published!</h3>
              <p className="text-xs text-gray-300">Score of <span className="font-bold text-white">{calculatedTotal} / 100</span> recorded into student transcript.</p>
              <button
                onClick={() => setPublished(false)}
                className="px-4 py-2 rounded-xl bg-teal-500 text-gray-950 font-bold text-xs"
              >
                Grade Next Submission
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
