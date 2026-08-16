'use client';

import { useState, useEffect } from 'react';
import { 
  Clock, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  Send,
  HelpCircle
} from 'lucide-react';

export default function StudentExamsPage() {
  const [activeExam, setActiveExam] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    {
      id: 1,
      type: 'mcq',
      question: 'What is the primary guarantee of the two-phase commit (2PC) consensus protocol?',
      options: ['Linearizability', 'Atomicity across distributed nodes', 'Eventual Consistency', 'Partition Tolerance']
    },
    {
      id: 2,
      type: 'mcq',
      question: 'In Raft consensus, what triggers a follower node to transition to candidate state?',
      options: ['Log truncation event', 'Randomized election timeout expiration', 'Leader abdication command', 'Network split']
    },
    {
      id: 3,
      type: 'essay',
      question: 'Differentiate Paxos versus Raft in terms of leader state complexity and log replication safety guarantees.',
    }
  ];

  // Tab switch proctoring detection
  useEffect(() => {
    if (!activeExam || submitted) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitchCount((prev) => prev + 1);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [activeExam, submitted]);

  // Timer countdown
  useEffect(() => {
    if (!activeExam || submitted) return;
    const interval = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [activeExam, submitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSelectAnswer = (qId: number, answerIndex: number) => {
    setAnswers({ ...answers, [qId]: answerIndex });
  };

  return (
    <div className="space-y-8">
      {!activeExam ? (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-extrabold text-[#800020]">Online Examinations</h1>
            <p className="text-sm text-slate-600 mt-1 font-medium">Take scheduled proctored online examinations.</p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#800020] uppercase tracking-wider">Scheduled Exam</span>
              <h3 className="font-extrabold text-slate-900 text-xl">Midterm Examination: Distributed Systems</h3>
              <p className="text-xs text-slate-500 font-medium">CS-401 • Duration: 120 Mins • Total Marks: 100 • Proctored Session</p>
            </div>

            <button
              onClick={() => setActiveExam(true)}
              className="px-6 py-3 rounded-xl bg-[#800020] text-white font-bold text-sm hover:bg-[#68001a] shadow-md shadow-maroon-900/10 transition-all"
            >
              Start Exam Session
            </button>
          </div>
        </div>
      ) : !submitted ? (
        /* Exam Player Interface */
        <div className="space-y-6 max-w-4xl mx-auto">
          {/* Top Bar with Proctoring Warning & Timer */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-[#800020] animate-pulse" />
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">AI Proctoring Active</span>
              {tabSwitchCount > 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-rose-100 border border-rose-300 text-rose-800 text-xs font-bold flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5 text-rose-700" /> {tabSwitchCount} Tab Switch Violations Logged
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-[#800020] font-mono font-bold text-lg">
              <Clock className="h-5 w-5 text-[#800020]" /> {formatTime(timeLeft)}
            </div>
          </div>

          {/* Question Viewer Card */}
          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="text-xs font-bold text-[#800020] uppercase tracking-wider">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-xs text-slate-500 font-semibold">Marks: 10</span>
            </div>

            <h3 className="text-lg font-bold text-slate-900 leading-relaxed">
              {questions[currentQuestion].question}
            </h3>

            {questions[currentQuestion].type === 'mcq' ? (
              <div className="space-y-3">
                {questions[currentQuestion].options?.map((opt, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleSelectAnswer(questions[currentQuestion].id, idx)}
                    className={`p-4 rounded-xl border text-sm font-semibold cursor-pointer transition-all ${
                      answers[questions[currentQuestion].id] === idx
                        ? 'bg-rose-50 border-[#800020] text-[#800020] shadow-xs'
                        : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:border-rose-200 hover:bg-slate-50'
                    }`}
                  >
                    {opt}
                  </div>
                ))}
              </div>
            ) : (
              <textarea
                rows={5}
                placeholder="Type your essay answer here..."
                className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#800020] text-sm"
              />
            )}

            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              <button
                disabled={currentQuestion === 0}
                onClick={() => setCurrentQuestion((q) => q - 1)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-600 hover:bg-slate-200 disabled:opacity-50"
              >
                Previous
              </button>

              {currentQuestion < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentQuestion((q) => q + 1)}
                  className="px-6 py-2.5 rounded-xl bg-[#800020] text-white font-bold text-xs hover:bg-[#68001a] shadow-md"
                >
                  Next Question
                </button>
              ) : (
                <button
                  onClick={() => setSubmitted(true)}
                  className="px-6 py-2.5 rounded-xl bg-[#800020] text-white font-bold text-xs hover:bg-[#68001a] shadow-md shadow-maroon-900/10"
                >
                  Submit Final Exam
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Result Summary */
        <div className="max-w-xl mx-auto p-8 rounded-2xl bg-white border border-slate-200 text-center space-y-6 shadow-xl">
          <CheckCircle2 className="h-16 w-16 text-emerald-600 mx-auto" />
          <h2 className="text-2xl font-extrabold text-slate-900">Exam Submitted Successfully!</h2>
          <p className="text-sm text-slate-600 font-medium">
            Your answers have been securely recorded. Auto-scored MCQs indicate <span className="text-[#800020] font-bold">20/20 pts</span>. Essay question is pending teacher review.
          </p>
          <button
            onClick={() => { setActiveExam(false); setSubmitted(false); }}
            className="px-6 py-3 rounded-xl bg-[#800020] text-white font-bold text-sm hover:bg-[#68001a] shadow-md"
          >
            Return to Exams List
          </button>
        </div>
      )}
    </div>
  );
}
