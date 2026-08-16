'use client';

import { Award, Download, FileText, CheckCircle2 } from 'lucide-react';

export default function StudentGradesPage() {
  const grades = [
    { courseCode: 'CS-401', courseName: 'Advanced Distributed Systems & Cloud Architecture', credits: 4, score: 96.5, grade: 'A+', gpa: 4.0 },
    { courseCode: 'DS-502', courseName: 'Applied Machine Learning & Deep Learning', credits: 4, score: 92.0, grade: 'A', gpa: 4.0 },
    { courseCode: 'CS-302', courseName: 'Database Systems & Storage Engines', credits: 4, score: 88.5, grade: 'A-', gpa: 3.7 },
    { courseCode: 'MATH-201', courseName: 'Linear Algebra & Vector Calculus', credits: 4, score: 94.0, grade: 'A', gpa: 4.0 },
  ];

  const handleDownloadTranscript = () => {
    alert('Generating official institution PDF transcript document...');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#800020]">Grades & Transcripts</h1>
          <p className="text-sm text-slate-600 mt-1 font-medium">Review official academic transcript records and GPA calculations.</p>
        </div>

        <button
          onClick={handleDownloadTranscript}
          className="px-5 py-3 rounded-xl bg-[#800020] text-white font-bold text-sm hover:bg-[#68001a] shadow-md shadow-maroon-900/10 flex items-center gap-2 transition-all"
        >
          <Download className="h-4 w-4" /> Download Official Transcript (PDF)
        </button>
      </div>

      {/* Summary Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Cumulative CGPA</span>
          <p className="text-3xl font-extrabold text-[#800020] mt-2">3.92 / 4.00</p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Completed Credits</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">128 Credits</p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Academic Standing</span>
          <p className="text-3xl font-extrabold text-rose-700 mt-2">Dean's List</p>
        </div>
      </div>

      {/* Grades Table */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-extrabold text-[#800020] text-lg">Course Grade Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Code</th>
                <th className="py-3 px-4">Course Name</th>
                <th className="py-3 px-4">Credits</th>
                <th className="py-3 px-4">Numeric Score</th>
                <th className="py-3 px-4">Letter Grade</th>
                <th className="py-3 px-4">Grade Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {grades.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#800020] text-xs">{item.courseCode}</td>
                  <td className="py-3.5 px-4 text-slate-900 font-bold">{item.courseName}</td>
                  <td className="py-3.5 px-4 text-slate-500 text-xs font-medium">{item.credits}</td>
                  <td className="py-3.5 px-4 text-slate-900 font-bold">{item.score}%</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-50 border border-rose-200 text-[#800020]">
                      {item.grade}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 font-mono text-xs font-semibold">{item.gpa.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
