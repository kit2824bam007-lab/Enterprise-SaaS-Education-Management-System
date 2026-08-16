-- ============================================================================
-- EduPortal Pro - Seed Data Script
-- Seed Data for Institutions, Users, Courses, Classes, Assignments, Submissions,
-- Grades, Attendance, Exams, and AI Insights
-- ============================================================================

-- Clear existing data (in correct cascade order)
TRUNCATE activity_logs, ai_insights, academic_records, examinations, attendance, grades, submissions, assignments, enrollments, classes, courses, users, institutions CASCADE;

-- Fixed UUIDs for predictable references
DO $$
DECLARE
    inst_id UUID := '00000000-0000-0000-0000-000000000001';
    superadmin_id UUID := '11111111-1111-1111-1111-111111111111';
    admin_id UUID := '22222222-2222-2222-2222-222222222222';
    teacher1_id UUID := '33333333-3333-3333-3333-333333333331';
    teacher2_id UUID := '33333333-3333-3333-3333-333333333332';
    student1_id UUID := '44444444-4444-4444-4444-444444444441';
    student2_id UUID := '44444444-4444-4444-4444-444444444442';
    student3_id UUID := '44444444-4444-4444-4444-444444444443';
    
    course1_id UUID := '55555555-5555-5555-5555-555555555551';
    course2_id UUID := '55555555-5555-5555-5555-555555555552';
    
    class1_id UUID := '66666666-6666-6666-6666-666666666661';
    class2_id UUID := '66666666-6666-6666-6666-666666666662';
    
    assign1_id UUID := '77777777-7777-7777-7777-777777777771';
    sub1_id UUID := '88888888-8888-8888-8888-888888888881';
    sub2_id UUID := '88888888-8888-8888-8888-888888888882';
BEGIN

    -- 1. Insert Institution
    INSERT INTO institutions (id, name, slug, subscription_tier, settings)
    VALUES (
        inst_id, 
        'Stanford Institute of Technology', 
        'stanford-tech', 
        'enterprise', 
        '{"theme": "dark_emerald", "logo_url": "https://images.unsplash.com/photo-1562774053-701939374585", "allow_self_registration": true}'
    );

    -- 2. Insert Users (Password: Password123! hashed with bcrypt)
    -- Hash: $2b$12$e6mZtD... (simulated valid bcrypt)
    INSERT INTO users (id, institution_id, email, password_hash, role, profile, mfa_enabled, is_active)
    VALUES 
    (superadmin_id, inst_id, 'superadmin@eduportal.com', '$2b$12$R9h/cIPz0gi.URNNX3kh2OPST9/PgBkqquji.wGG3M.SnpLz4Z.Oa', 'super_admin', '{"first_name": "Elena", "last_name": "Rostova", "phone": "+1-555-0100", "avatar_url": "https://i.pravatar.cc/150?img=1", "department": "Executive Office"}', true, true),
    (admin_id, inst_id, 'admin@eduportal.com', '$2b$12$R9h/cIPz0gi.URNNX3kh2OPST9/PgBkqquji.wGG3M.SnpLz4Z.Oa', 'admin', '{"first_name": "Marcus", "last_name": "Vance", "phone": "+1-555-0101", "avatar_url": "https://i.pravatar.cc/150?img=2", "department": "Academic Affairs"}', false, true),
    (teacher1_id, inst_id, 'teacher@eduportal.com', '$2b$12$R9h/cIPz0gi.URNNX3kh2OPST9/PgBkqquji.wGG3M.SnpLz4Z.Oa', 'teacher', '{"first_name": "Dr. Sarah", "last_name": "Chen", "phone": "+1-555-0102", "avatar_url": "https://i.pravatar.cc/150?img=3", "department": "Computer Science"}', true, true),
    (teacher2_id, inst_id, 'teacher2@eduportal.com', '$2b$12$R9h/cIPz0gi.URNNX3kh2OPST9/PgBkqquji.wGG3M.SnpLz4Z.Oa', 'teacher', '{"first_name": "Prof. Robert", "last_name": "Miller", "phone": "+1-555-0103", "avatar_url": "https://i.pravatar.cc/150?img=4", "department": "Data Science"}', false, true),
    (student1_id, inst_id, 'student@eduportal.com', '$2b$12$R9h/cIPz0gi.URNNX3kh2OPST9/PgBkqquji.wGG3M.SnpLz4Z.Oa', 'student', '{"first_name": "Alex", "last_name": "Rivera", "phone": "+1-555-0104", "avatar_url": "https://i.pravatar.cc/150?img=5", "department": "Computer Science"}', false, true),
    (student2_id, inst_id, 'student2@eduportal.com', '$2b$12$R9h/cIPz0gi.URNNX3kh2OPST9/PgBkqquji.wGG3M.SnpLz4Z.Oa', 'student', '{"first_name": "Maya", "last_name": "Lin", "phone": "+1-555-0105", "avatar_url": "https://i.pravatar.cc/150?img=6", "department": "Computer Science"}', false, true),
    (student3_id, inst_id, 'student3@eduportal.com', '$2b$12$R9h/cIPz0gi.URNNX3kh2OPST9/PgBkqquji.wGG3M.SnpLz4Z.Oa', 'student', '{"first_name": "Jordan", "last_name": "Smyth", "phone": "+1-555-0106", "avatar_url": "https://i.pravatar.cc/150?img=7", "department": "Data Science"}', false, true);

    -- 3. Insert Courses
    INSERT INTO courses (id, institution_id, code, name, description, credits, syllabus, status, created_by)
    VALUES 
    (course1_id, inst_id, 'CS-401', 'Advanced Distributed Systems & Cloud Architecture', 'Deep dive into microservices, consensus protocols, Kafka, distributed transactions, and Kubernetes orchestration.', 4, '{"topics": ["Consensus (Raft/Paxos)", "Kafka Architecture", "NestJS Microservices", "Kubernetes Ingress & Scaling"], "textbooks": ["Designing Data-Intensive Applications by Martin Kleppmann"], "grading_policy": {"assignments": 40, "midterm": 25, "final_project": 35}}', 'approved', teacher1_id),
    (course2_id, inst_id, 'DS-502', 'Applied Machine Learning & Deep Learning', 'Supervised & unsupervised learning, Neural Networks, PyTorch, XGBoost at-risk modeling, and ML pipelines.', 4, '{"topics": ["Gradient Boosting", "LSTM Sequential Forecasting", "BERT Semantic Similarity", "MLOps with Airflow & MLflow"], "textbooks": ["Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow"], "grading_policy": {"labs": 30, "midterm": 30, "final_project": 40}}', 'approved', teacher2_id);

    -- 4. Insert Classes
    INSERT INTO classes (id, course_id, teacher_id, semester, year, schedule, max_capacity, enrollment_status)
    VALUES
    (class1_id, course1_id, teacher1_id, 'Fall', 2026, '[{"day": "Monday", "start_time": "10:00", "end_time": "12:00", "room": "Lab 402"}, {"day": "Wednesday", "start_time": "10:00", "end_time": "12:00", "room": "Lab 402"}]', 40, 'open'),
    (class2_id, course2_id, teacher2_id, 'Fall', 2026, '[{"day": "Tuesday", "start_time": "14:00", "end_time": "16:00", "room": "Auditorium B"}, {"day": "Thursday", "start_time": "14:00", "end_time": "16:00", "room": "Auditorium B"}]', 50, 'open');

    -- 5. Insert Enrollments
    INSERT INTO enrollments (class_id, student_id, status)
    VALUES 
    (class1_id, student1_id, 'enrolled'),
    (class1_id, student2_id, 'enrolled'),
    (class1_id, student3_id, 'enrolled'),
    (class2_id, student1_id, 'enrolled'),
    (class2_id, student2_id, 'enrolled');

    -- 6. Insert Assignment
    INSERT INTO assignments (id, class_id, title, description, type, rubric, max_score, due_date, allow_late_submission)
    VALUES 
    (assign1_id, class1_id, 'Assignment 1: Distributed Raft Consensus Engine', 'Implement a multi-node Raft consensus cluster in Node.js/TypeScript handling leader election and log replication.', 'project', '{"criteria": [{"name": "Leader Election Logic", "weight": 40, "max_points": 40}, {"name": "Log Replication & State Machine", "weight": 40, "max_points": 40}, {"name": "Fault Tolerance Unit Tests", "weight": 20, "max_points": 20}]}', 100.00, NOW() + INTERVAL '7 days', true);

    -- 7. Insert Submissions
    INSERT INTO submissions (id, assignment_id, student_id, content, file_urls, submitted_at, is_late, plagiarism_score, status)
    VALUES
    (sub1_id, assign1_id, student1_id, 'Here is my complete implementation of the Raft consensus cluster with heartbeats and randomized election timeouts.', ARRAY['https://storage.eduportal.com/submissions/raft-cluster-alex.zip'], NOW() - INTERVAL '1 day', false, 2.50, 'graded'),
    (sub2_id, assign1_id, student2_id, 'Attached is the full solution code including unit tests covering node crashes and network splits.', ARRAY['https://storage.eduportal.com/submissions/raft-maya.zip'], NOW() - INTERVAL '2 hours', false, 4.10, 'submitted');

    -- 8. Insert Grade
    INSERT INTO grades (submission_id, score, feedback, graded_by, rubric_scores)
    VALUES 
    (sub1_id, 96.50, 'Outstanding implementation! The heartbeat timer randomization and term comparison logic handled edge cases flawlessly.', teacher1_id, '{"Leader Election Logic": 40, "Log Replication & State Machine": 38.5, "Fault Tolerance Unit Tests": 18}');

    -- 9. Insert Attendance Records
    INSERT INTO attendance (class_id, student_id, date, status, check_in_time, method)
    VALUES 
    (class1_id, student1_id, CURRENT_DATE - INTERVAL '2 days', 'present', NOW() - INTERVAL '2 days', 'qr_scan'),
    (class1_id, student2_id, CURRENT_DATE - INTERVAL '2 days', 'present', NOW() - INTERVAL '2 days', 'qr_scan'),
    (class1_id, student3_id, CURRENT_DATE - INTERVAL '2 days', 'late', NOW() - INTERVAL '2 days', 'manual'),
    (class1_id, student1_id, CURRENT_DATE - INTERVAL '1 day', 'present', NOW() - INTERVAL '1 day', 'qr_scan'),
    (class1_id, student2_id, CURRENT_DATE - INTERVAL '1 day', 'absent', NULL, 'manual');

    -- 10. Insert Examination
    INSERT INTO examinations (class_id, name, type, schedule, duration_minutes, total_marks, passing_marks, question_paper, is_proctored, status)
    VALUES 
    (class1_id, 'Midterm Examination: Distributed Systems Architecture', 'midterm', '{"date": "2026-09-20", "start_time": "10:00", "end_time": "12:00"}', 120, 100.00, 40.00, '{"questions": [{"id": 1, "type": "mcq", "question": "What is the primary guarantee of two-phase commit protocol?", "options": ["Linearizability", "Atomicity", "Eventual Consistency", "Partition Tolerance"], "answer": 1, "marks": 10}, {"id": 2, "type": "essay", "question": "Explain Paxos versus Raft consensus algorithms in terms of leader state.", "marks": 20}]}', true, 'scheduled');

    -- 11. Insert Academic Record
    INSERT INTO academic_records (student_id, class_id, semester, year, gpa, cgpa, total_credits, remarks)
    VALUES 
    (student1_id, class1_id, 'Spring', 2026, 3.92, 3.88, 16, 'Dean List Honors'),
    (student2_id, class1_id, 'Spring', 2026, 3.75, 3.70, 16, 'Good Academic Standing');

    -- 12. Insert AI Insights
    INSERT INTO ai_insights (student_id, insight_type, category, severity, description, recommendation, confidence_score, model_version)
    VALUES 
    (student3_id, 'at_risk', 'attendance', 'high', 'Student attendance dropped below 75% in CS-401 over the last 14 days.', 'Schedule a 1-on-1 counseling session and recommend reviewing lecture recordings for Raft consensus.', 0.9250, 'v1.2.0-xgboost'),
    (student1_id, 'strength', 'assignment', 'low', 'Top 5% score in Raft Consensus implementation with high code quality.', 'Encourage student to join the Cloud Systems Research peer study group as a peer mentor.', 0.9810, 'v1.2.0-bert');

END $$;
