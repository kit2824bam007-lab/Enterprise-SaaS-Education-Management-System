-- ============================================================================
-- EduPortal Pro - Enterprise Multi-Tenant PostgreSQL Schema
-- Version: 1.0.0
-- Database: PostgreSQL 15+
-- ============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. CORE TABLES & ENUMS
-- ============================================================================

-- Subscription Tier Enum
CREATE TYPE subscription_tier_enum AS ENUM ('free', 'starter', 'pro', 'enterprise');

-- User Role Enum
CREATE TYPE user_role_enum AS ENUM ('super_admin', 'admin', 'teacher', 'student', 'parent');

-- Course Status Enum
CREATE TYPE course_status_enum AS ENUM ('draft', 'pending_approval', 'approved', 'archived');

-- Enrollment Status Enum
CREATE TYPE enrollment_status_enum AS ENUM ('enrolled', 'waitlisted', 'dropped', 'completed');

-- Assignment Type Enum
CREATE TYPE assignment_type_enum AS ENUM ('homework', 'quiz', 'project', 'exam', 'lab');

-- Submission Status Enum
CREATE TYPE submission_status_enum AS ENUM ('submitted', 'graded', 'late', 'resubmitted');

-- Attendance Status Enum
CREATE TYPE attendance_status_enum AS ENUM ('present', 'absent', 'late', 'excused');

-- Attendance Method Enum
CREATE TYPE attendance_method_enum AS ENUM ('manual', 'qr_scan', 'biometric', 'gps');

-- Examination Type Enum
CREATE TYPE exam_type_enum AS ENUM ('midterm', 'final', 'quiz', 'practical');

-- Examination Status Enum
CREATE TYPE exam_status_enum AS ENUM ('scheduled', 'in_progress', 'completed', 'cancelled');

-- AI Insight Severity Enum
CREATE TYPE insight_severity_enum AS ENUM ('low', 'medium', 'high', 'critical');

-- AI Insight Type Enum
CREATE TYPE insight_type_enum AS ENUM ('at_risk', 'improvement', 'strength', 'trend');

-- AI Insight Category Enum
CREATE TYPE insight_category_enum AS ENUM ('attendance', 'assignment', 'exam', 'overall');

-- ----------------------------------------------------------------------------
-- Institutions (Tenants) Table
-- ----------------------------------------------------------------------------
CREATE TABLE institutions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    subscription_tier subscription_tier_enum NOT NULL DEFAULT 'pro',
    settings JSONB NOT NULL DEFAULT '{"theme": "default", "logo_url": null, "allow_self_registration": true}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- Users Table
-- ----------------------------------------------------------------------------
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    institution_id UUID NOT NULL REFERENCES institutions(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role_enum NOT NULL DEFAULT 'student',
    profile JSONB NOT NULL DEFAULT '{"first_name": "", "last_name": "", "phone": "", "avatar_url": "", "department": ""}',
    mfa_enabled BOOLEAN NOT NULL DEFAULT false,
    mfa_secret VARCHAR(255),
    last_login TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_users_institution_email UNIQUE (institution_id, email)
);

-- ----------------------------------------------------------------------------
-- Courses Table
-- ----------------------------------------------------------------------------
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    institution_id UUID NOT NULL REFERENCES institutions(id) ON DELETE CASCADE,
    code VARCHAR(50) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    credits INT NOT NULL DEFAULT 3,
    syllabus JSONB NOT NULL DEFAULT '{"topics": [], "textbooks": [], "grading_policy": {}}',
    prerequisites UUID[] DEFAULT '{}',
    max_students INT NOT NULL DEFAULT 60,
    status course_status_enum NOT NULL DEFAULT 'approved',
    version INT NOT NULL DEFAULT 1,
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_courses_institution_code UNIQUE (institution_id, code)
);

-- ----------------------------------------------------------------------------
-- Classes Table (Instances of Courses)
-- ----------------------------------------------------------------------------
CREATE TABLE classes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    teacher_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    semester VARCHAR(50) NOT NULL,
    year INT NOT NULL,
    schedule JSONB NOT NULL DEFAULT '[{"day": "Monday", "start_time": "09:00", "end_time": "10:30", "room": "Room 101"}]',
    max_capacity INT NOT NULL DEFAULT 50,
    enrollment_status VARCHAR(50) NOT NULL DEFAULT 'open',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- Enrollments Table
-- ----------------------------------------------------------------------------
CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    class_id UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status enrollment_status_enum NOT NULL DEFAULT 'enrolled',
    enrollment_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completion_date TIMESTAMP WITH TIME ZONE,
    final_grade VARCHAR(10),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_enrollments_class_student UNIQUE (class_id, student_id)
);

-- ----------------------------------------------------------------------------
-- Assignments Table
-- ----------------------------------------------------------------------------
CREATE TABLE assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    class_id UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    type assignment_type_enum NOT NULL DEFAULT 'homework',
    rubric JSONB NOT NULL DEFAULT '{"criteria": [{"name": "Completeness", "weight": 50, "max_points": 50}, {"name": "Accuracy", "weight": 50, "max_points": 50}]}',
    max_score NUMERIC(5,2) NOT NULL DEFAULT 100.00,
    due_date TIMESTAMP WITH TIME ZONE NOT NULL,
    allow_late_submission BOOLEAN NOT NULL DEFAULT true,
    late_penalty_percent NUMERIC(5,2) DEFAULT 10.00,
    attachments UUID[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- Submissions Table
-- ----------------------------------------------------------------------------
CREATE TABLE submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assignment_id UUID NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT,
    file_urls TEXT[] DEFAULT '{}',
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_late BOOLEAN NOT NULL DEFAULT false,
    plagiarism_score NUMERIC(5,2) DEFAULT 0.00,
    plagiarism_report JSONB DEFAULT '{}',
    status submission_status_enum NOT NULL DEFAULT 'submitted',
    CONSTRAINT uk_submissions_assignment_student UNIQUE (assignment_id, student_id)
);

-- ----------------------------------------------------------------------------
-- Grades Table
-- ----------------------------------------------------------------------------
CREATE TABLE grades (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    submission_id UUID NOT NULL UNIQUE REFERENCES submissions(id) ON DELETE CASCADE,
    score NUMERIC(5,2) NOT NULL,
    feedback TEXT,
    graded_by UUID REFERENCES users(id) ON DELETE SET NULL,
    graded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    rubric_scores JSONB DEFAULT '{}',
    version INT NOT NULL DEFAULT 1
);

-- ----------------------------------------------------------------------------
-- Attendance Table
-- ----------------------------------------------------------------------------
CREATE TABLE attendance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    class_id UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    status attendance_status_enum NOT NULL DEFAULT 'present',
    check_in_time TIMESTAMP WITH TIME ZONE,
    check_out_time TIMESTAMP WITH TIME ZONE,
    method attendance_method_enum NOT NULL DEFAULT 'manual',
    location JSONB DEFAULT '{}',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_attendance_class_student_date UNIQUE (class_id, student_id, date)
);

-- ----------------------------------------------------------------------------
-- Examinations Table
-- ----------------------------------------------------------------------------
CREATE TABLE examinations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    class_id UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type exam_type_enum NOT NULL DEFAULT 'midterm',
    schedule JSONB NOT NULL DEFAULT '{"date": "2026-09-15", "start_time": "10:00", "end_time": "12:00"}',
    duration_minutes INT NOT NULL DEFAULT 120,
    total_marks NUMERIC(5,2) NOT NULL DEFAULT 100.00,
    passing_marks NUMERIC(5,2) NOT NULL DEFAULT 40.00,
    question_paper JSONB NOT NULL DEFAULT '{"questions": []}',
    is_proctored BOOLEAN NOT NULL DEFAULT true,
    status exam_status_enum NOT NULL DEFAULT 'scheduled',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- Academic Records Table
-- ----------------------------------------------------------------------------
CREATE TABLE academic_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    class_id UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    semester VARCHAR(50) NOT NULL,
    year INT NOT NULL,
    gpa NUMERIC(3,2) NOT NULL,
    cgpa NUMERIC(3,2) NOT NULL,
    total_credits INT NOT NULL,
    remarks TEXT,
    generated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_academic_records_student_class UNIQUE (student_id, class_id)
);

-- ----------------------------------------------------------------------------
-- AI Insights Table
-- ----------------------------------------------------------------------------
CREATE TABLE ai_insights (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    insight_type insight_type_enum NOT NULL DEFAULT 'at_risk',
    category insight_category_enum NOT NULL DEFAULT 'overall',
    severity insight_severity_enum NOT NULL DEFAULT 'medium',
    description TEXT NOT NULL,
    recommendation TEXT NOT NULL,
    confidence_score NUMERIC(5,4) NOT NULL DEFAULT 0.8500,
    model_version VARCHAR(50) NOT NULL DEFAULT 'v1.2.0',
    generated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    acknowledged_at TIMESTAMP WITH TIME ZONE,
    acknowledged_by UUID REFERENCES users(id) ON DELETE SET NULL
);

-- ----------------------------------------------------------------------------
-- Activity Logs Table (Audit Trail)
-- ----------------------------------------------------------------------------
CREATE TABLE activity_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id VARCHAR(255) NOT NULL,
    old_values JSONB DEFAULT '{}',
    new_values JSONB DEFAULT '{}',
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- 2. INDEXES (B-Tree on FKs & Dates, GIN on JSONB)
-- ============================================================================

-- B-Tree Indexes
CREATE INDEX idx_users_institution ON users(institution_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

CREATE INDEX idx_courses_institution ON courses(institution_id);
CREATE INDEX idx_courses_code ON courses(code);
CREATE INDEX idx_courses_status ON courses(status);

CREATE INDEX idx_classes_course ON classes(course_id);
CREATE INDEX idx_classes_teacher ON classes(teacher_id);
CREATE INDEX idx_classes_semester_year ON classes(semester, year);

CREATE INDEX idx_enrollments_class ON enrollments(class_id);
CREATE INDEX idx_enrollments_student ON enrollments(student_id);
CREATE INDEX idx_enrollments_status ON enrollments(status);

CREATE INDEX idx_assignments_class ON assignments(class_id);
CREATE INDEX idx_assignments_due_date ON assignments(due_date);

CREATE INDEX idx_submissions_assignment ON submissions(assignment_id);
CREATE INDEX idx_submissions_student ON submissions(student_id);
CREATE INDEX idx_submissions_status ON submissions(status);

CREATE INDEX idx_attendance_class_date ON attendance(class_id, date);
CREATE INDEX idx_attendance_student ON attendance(student_id);
CREATE INDEX idx_attendance_status ON attendance(status);

CREATE INDEX idx_examinations_class ON examinations(class_id);
CREATE INDEX idx_examinations_status ON examinations(status);

CREATE INDEX idx_academic_records_student ON academic_records(student_id);
CREATE INDEX idx_ai_insights_student ON ai_insights(student_id);
CREATE INDEX idx_ai_insights_severity ON ai_insights(severity);

CREATE INDEX idx_activity_logs_user ON activity_logs(user_id);
CREATE INDEX idx_activity_logs_created_at ON activity_logs(created_at);

-- GIN Indexes on JSONB columns
CREATE INDEX idx_users_profile_gin ON users USING GIN (profile);
CREATE INDEX idx_courses_syllabus_gin ON courses USING GIN (syllabus);
CREATE INDEX idx_classes_schedule_gin ON classes USING GIN (schedule);
CREATE INDEX idx_assignments_rubric_gin ON assignments USING GIN (rubric);
CREATE INDEX idx_submissions_plagiarism_gin ON submissions USING GIN (plagiarism_report);
CREATE INDEX idx_grades_rubric_scores_gin ON grades USING GIN (rubric_scores);
CREATE INDEX idx_examinations_questions_gin ON examinations USING GIN (question_paper);
CREATE INDEX idx_activity_logs_new_values_gin ON activity_logs USING GIN (new_values);

-- ============================================================================
-- 3. ROW-LEVEL SECURITY (RLS) POLICIES FOR MULTI-TENANCY
-- ============================================================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE examinations ENABLE ROW LEVEL SECURITY;

-- Helper policy definition pattern for tenant isolation
CREATE POLICY tenant_isolation_users ON users 
    USING (institution_id = NULLIF(current_setting('app.current_institution_id', true), '')::UUID 
           OR current_setting('app.is_super_admin', true) = 'true');

CREATE POLICY tenant_isolation_courses ON courses 
    USING (institution_id = NULLIF(current_setting('app.current_institution_id', true), '')::UUID 
           OR current_setting('app.is_super_admin', true) = 'true');

-- ============================================================================
-- 4. AUDIT LOGGING TRIGGER
-- ============================================================================

CREATE OR REPLACE FUNCTION audit_log_trigger_func()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO activity_logs (
        user_id,
        action,
        entity_type,
        entity_id,
        old_values,
        new_values,
        created_at
    )
    VALUES (
        NULLIF(current_setting('app.current_user_id', true), '')::UUID,
        TG_OP,
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id)::TEXT,
        CASE WHEN TG_OP IN ('UPDATE', 'DELETE') THEN to_jsonb(OLD) ELSE '{}'::jsonb END,
        CASE WHEN TG_OP IN ('INSERT', 'UPDATE') THEN to_jsonb(NEW) ELSE '{}'::jsonb END,
        CURRENT_TIMESTAMP
    );
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Attach trigger to sensitive tables
CREATE TRIGGER audit_users_trigger
    AFTER INSERT OR UPDATE OR DELETE ON users
    FOR EACH ROW EXECUTE FUNCTION audit_log_trigger_func();

CREATE TRIGGER audit_grades_trigger
    AFTER INSERT OR UPDATE OR DELETE ON grades
    FOR EACH ROW EXECUTE FUNCTION audit_log_trigger_func();
