'use client';

import { BookOpen, User, Clock, CheckCircle, Sparkles, FileText, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function StudentCoursesPage() {
  const courses = [
    {
      id: 'CS-401',
      title: 'Advanced Distributed Systems & Consensus',
      instructor: 'Dr. Sarah Chen',
      credits: 4,
      schedule: 'Mon, Wed 10:00 AM - 11:30 AM',
      progress: 88,
      grade: 'A',
      status: 'Active',
      color: 'border-rose-200 bg-rose-50/30'
    },
    {
      id: 'DS-502',
      title: 'Applied Machine Learning & Predictive Risk',
      instructor: 'Prof. Michael Thorne',
      credits: 4,
      schedule: 'Tue, Thu 02:00 PM - 03:30 PM',
      progress: 94,
      grade: 'A+',
      status: 'Active',
      color: 'border-maroon-200 bg-maroon-50/20'
    },
    {
      id: 'CS-350',
      title: 'Database Internals & Storage Engines',
      instructor: 'Dr. Robert Vance',
      credits: 4,
      schedule: 'Mon, Wed 01:00 PM - 02:30 PM',
      progress: 82,
      grade: 'A-',
      status: 'Active',
      color: 'border-rose-200 bg-rose-50/30'
    },
    {
      id: 'SE-410',
      title: 'Software Architecture & Cloud Microservices',
      instructor: 'Prof. Elena Rostova',
      credits: 4,
      schedule: 'Fri 09:00 AM - 12:00 PM',
      progress: 90,
      grade: 'A',
      status: 'Active',
      color: 'border-maroon-200 bg-maroon-50/20'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#800020]">My Enrolled Courses</h1>
          <p className="text-sm text-slate-600 mt-1">Fall 2026 Academic Term • 16 Total Credit Hours</p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-[#800020] text-xs font-bold">
          <Sparkles className="h-4 w-4 text-[#800020]" /> Role Authorized Student Roster
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className={`p-6 rounded-2xl bg-white border ${course.color} shadow-sm hover:shadow-md transition-all space-y-4 relative overflow-hidden`}
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-lg bg-[#800020] text-white text-xs font-extrabold font-mono shadow-xs">
                {course.id}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-1">
                <CheckCircle className="h-3 w-3 text-emerald-600" /> Current Grade: {course.grade}
              </span>
            </div>

            <div>
              <h3 className="font-extrabold text-slate-900 text-lg">{course.title}</h3>
              <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mt-1">
                <User className="h-3.5 w-3.5 text-[#800020]" /> {course.instructor}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-slate-400" /> {course.schedule}
              </div>
              <div className="flex items-center gap-1.5 justify-end font-semibold text-[#800020]">
                {course.credits} Credits
              </div>
            </div>

            {/* Course Completion Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-600">Syllabus Completion</span>
                <span className="text-[#800020]">{course.progress}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#800020] to-rose-600 rounded-full"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Link
                href="/student/assignments"
                className="text-xs font-bold text-[#800020] hover:underline flex items-center gap-1"
              >
                <FileText className="h-3.5 w-3.5" /> View Assignments
              </Link>
              <Link
                href="/student/exams"
                className="text-xs font-bold text-rose-700 hover:text-[#800020] flex items-center gap-1"
              >
                Exam Schedule <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
