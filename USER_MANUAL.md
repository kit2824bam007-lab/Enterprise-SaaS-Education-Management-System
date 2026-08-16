# EduPortal Pro - Role-Based User Manual

Welcome to EduPortal Pro. This user manual outlines operations for Students, Teachers, and Administrators.

---

## 1. Student Portal Guide

### Logging In & MFA Verification
1. Navigate to `/login`.
2. Enter your student email (`student@eduportal.com`) and password (`Password123!`).
3. Enter your 6-digit TOTP authentication code (`123456` in demo mode).

### Submitting Coursework & Checking Plagiarism
1. Go to **Assignments** from the left navigation bar.
2. Select your pending assignment (e.g., *Assignment 1: Distributed Raft Consensus Engine*).
3. Review the rubric criteria breakdown.
4. Type your submission notes or upload a `.zip` archive.
5. Click **Submit Assignment & Run AI Audit**. An instant modal will display your TF-IDF plagiarism similarity score and auto-generated rubric feedback.

### QR Code Attendance Check-in
1. Go to **Attendance**.
2. Click **Scan Class QR Code**.
3. Align your camera stream with the rotating QR code projected by your professor. Check-in is verified instantly via Socket.io.

---

## 2. Teacher Portal Guide

### Side-by-Side Submission Grading
1. Go to **Grading Suite**.
2. Review the student's submitted code artifact on the left panel.
3. On the right panel, adjust rubric criteria points (e.g., Leader Election Logic, Log Replication).
4. Review the AI-suggested score and feedback.
5. Click **Save & Publish Grade** to push the score into official transcripts.

### Launching Live QR Code Attendance
1. Go to **Attendance & QR**.
2. Click **Launch Live Class QR Display**.
3. Project the modal on your classroom screen. The HMAC token auto-rotates every 30 seconds to prevent proxy attendance.

---

## 3. Administrator Portal Guide

### Managing Users & Bulk CSV Import
1. Go to **User Management**.
2. Filter users by role (*Student, Teacher, Admin*).
3. Click **Bulk Import Users (CSV)** to upload student rosters.

### System Audit Trail Inspection
1. Go to **Audit Trail**.
2. View real-time database mutation events (`INSERT`, `UPDATE`, `DELETE`).
3. Click **Inspect Diff** to view JSON diffs showing exact before and after values.
