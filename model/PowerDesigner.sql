-- PowerDesigner structural import only. Use platform/db/schema.sql to deploy.
-- Enums mapped to VARCHAR, JSON to LONGTEXT, BOOLEAN to TINYINT.
-- See the original DDL for storage, defaults, checks and procedural objects.

CREATE TABLE users (
    id INT NOT NULL AUTO_INCREMENT,
    username VARCHAR(40) NOT NULL,
    password_hash VARCHAR(180) NOT NULL,
    name VARCHAR(40) NOT NULL,
    role VARCHAR(7) NOT NULL,
    enabled TINYINT NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_users_username (username)
);

CREATE TABLE classes (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(60) NOT NULL,
    entry_year SMALLINT NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_classes_name (name)
);

CREATE TABLE students (
    id INT NOT NULL,
    student_no VARCHAR(20) NOT NULL,
    class_id INT NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_students_student_no (student_no),
    CONSTRAINT fk_student_user FOREIGN KEY (id) REFERENCES users (id),
    CONSTRAINT fk_student_class FOREIGN KEY (class_id) REFERENCES classes (id)
);

CREATE TABLE mentors (
    id INT NOT NULL,
    title VARCHAR(30) NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_mentor_user FOREIGN KEY (id) REFERENCES users (id)
);

CREATE TABLE terms (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(40) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    is_current TINYINT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_terms_name (name),
    UNIQUE KEY uq_terms_is_current (is_current)
);

CREATE TABLE snapshots (
    id INT NOT NULL AUTO_INCREMENT,
    term_id INT NOT NULL,
    student_id INT NOT NULL,
    version INT NOT NULL,
    gpa DECIMAL(3,2) NOT NULL,
    failed SMALLINT NOT NULL,
    credits DECIMAL(5,2) NOT NULL,
    attendance DECIMAL(5,2) NOT NULL,
    created_by INT NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_snapshot_version (term_id, student_id, version),
    UNIQUE KEY uq_snapshot_owner (id, term_id, student_id),
    CONSTRAINT fk_snapshot_term FOREIGN KEY (term_id) REFERENCES terms (id),
    CONSTRAINT fk_snapshot_student FOREIGN KEY (student_id) REFERENCES students (id),
    CONSTRAINT fk_snapshot_author FOREIGN KEY (created_by) REFERENCES users (id)
);

CREATE TABLE indicators (
    code VARCHAR(16) NOT NULL,
    name VARCHAR(30) NOT NULL,
    max_value DECIMAL(5,2) NOT NULL,
    unit VARCHAR(8) NOT NULL,
    PRIMARY KEY (code),
    UNIQUE KEY uq_indicators_name (name)
);

CREATE TABLE levels (
    id TINYINT NOT NULL,
    name VARCHAR(20) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_levels_name (name)
);

CREATE TABLE rules (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(60) NOT NULL,
    level_id TINYINT NOT NULL,
    logic_mode VARCHAR(3) NOT NULL,
    enabled TINYINT NOT NULL,
    updated_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_rules_name (name),
    CONSTRAINT fk_rule_level FOREIGN KEY (level_id) REFERENCES levels (id)
);

CREATE TABLE rule_conditions (
    id INT NOT NULL AUTO_INCREMENT,
    rule_id INT NOT NULL,
    metric VARCHAR(16) NOT NULL,
    op VARCHAR(2) NOT NULL,
    threshold DECIMAL(5,2) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_condition (rule_id, metric, op, threshold),
    CONSTRAINT fk_condition_rule FOREIGN KEY (rule_id) REFERENCES rules (id),
    CONSTRAINT fk_condition_metric FOREIGN KEY (metric) REFERENCES indicators (code)
);

CREATE TABLE scans (
    id INT NOT NULL AUTO_INCREMENT,
    term_id INT NOT NULL,
    created_by INT NOT NULL,
    total INT NOT NULL,
    created INT NOT NULL,
    upgraded INT NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_scan_term FOREIGN KEY (term_id) REFERENCES terms (id),
    CONSTRAINT fk_scan_author FOREIGN KEY (created_by) REFERENCES users (id)
);

CREATE TABLE alerts (
    id INT NOT NULL AUTO_INCREMENT,
    student_id INT NOT NULL,
    term_id INT NOT NULL,
    level_id TINYINT NOT NULL,
    snapshot_id INT NOT NULL,
    status VARCHAR(7) NOT NULL,
    reason VARCHAR(500) NOT NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    closed_at DATETIME NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_alert_student_term (student_id, term_id),
    CONSTRAINT fk_alert_student FOREIGN KEY (student_id) REFERENCES students (id),
    CONSTRAINT fk_alert_term FOREIGN KEY (term_id) REFERENCES terms (id),
    CONSTRAINT fk_alert_level FOREIGN KEY (level_id) REFERENCES levels (id),
    CONSTRAINT fk_alert_snapshot FOREIGN KEY (snapshot_id, term_id, student_id) REFERENCES snapshots (id, term_id, student_id)
);
CREATE INDEX idx_alert_queue ON alerts (status, updated_at);

CREATE TABLE alert_matches (
    id INT NOT NULL AUTO_INCREMENT,
    alert_id INT NOT NULL,
    scan_id INT NOT NULL,
    snapshot_id INT NOT NULL,
    rule_id INT NOT NULL,
    evidence LONGTEXT NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_match (alert_id, scan_id, rule_id),
    CONSTRAINT fk_hit_alert FOREIGN KEY (alert_id) REFERENCES alerts (id),
    CONSTRAINT fk_hit_scan FOREIGN KEY (scan_id) REFERENCES scans (id),
    CONSTRAINT fk_hit_snapshot FOREIGN KEY (snapshot_id) REFERENCES snapshots (id),
    CONSTRAINT fk_hit_rule FOREIGN KEY (rule_id) REFERENCES rules (id)
);

CREATE TABLE alert_events (
    id INT NOT NULL AUTO_INCREMENT,
    alert_id INT NOT NULL,
    actor_id INT NOT NULL,
    action VARCHAR(32) NOT NULL,
    detail VARCHAR(800) NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_event_alert FOREIGN KEY (alert_id) REFERENCES alerts (id),
    CONSTRAINT fk_event_actor FOREIGN KEY (actor_id) REFERENCES users (id)
);

CREATE TABLE measures (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(60) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_measures_name (name)
);

CREATE TABLE assignments (
    id INT NOT NULL AUTO_INCREMENT,
    alert_id INT NOT NULL,
    mentor_id INT NOT NULL,
    measure_id INT NOT NULL,
    assigned_by INT NOT NULL,
    plan VARCHAR(500) NOT NULL,
    due_date DATE NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_assignments_alert_id (alert_id),
    CONSTRAINT fk_assign_alert FOREIGN KEY (alert_id) REFERENCES alerts (id),
    CONSTRAINT fk_assign_mentor FOREIGN KEY (mentor_id) REFERENCES mentors (id),
    CONSTRAINT fk_assign_measure FOREIGN KEY (measure_id) REFERENCES measures (id),
    CONSTRAINT fk_assign_admin FOREIGN KEY (assigned_by) REFERENCES users (id)
);

CREATE TABLE records (
    id INT NOT NULL AUTO_INCREMENT,
    assignment_id INT NOT NULL,
    content VARCHAR(500) NOT NULL,
    progress TINYINT NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_record_assignment FOREIGN KEY (assignment_id) REFERENCES assignments (id)
);

CREATE TABLE feedback (
    id INT NOT NULL AUTO_INCREMENT,
    assignment_id INT NOT NULL,
    content VARCHAR(500) NOT NULL,
    rating TINYINT NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_feedback_assignment FOREIGN KEY (assignment_id) REFERENCES assignments (id)
);

CREATE TABLE evaluations (
    id INT NOT NULL AUTO_INCREMENT,
    assignment_id INT NOT NULL,
    summary VARCHAR(500) NOT NULL,
    score TINYINT NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_eval_assignment FOREIGN KEY (assignment_id) REFERENCES assignments (id)
);

CREATE TABLE reviews (
    id INT NOT NULL AUTO_INCREMENT,
    evaluation_id INT NOT NULL,
    reviewer_id INT NOT NULL,
    decision VARCHAR(7) NOT NULL,
    comment VARCHAR(500) NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_reviews_evaluation_id (evaluation_id),
    CONSTRAINT fk_review_eval FOREIGN KEY (evaluation_id) REFERENCES evaluations (id),
    CONSTRAINT fk_review_admin FOREIGN KEY (reviewer_id) REFERENCES users (id)
);

CREATE TABLE notices (
    id INT NOT NULL AUTO_INCREMENT,
    user_id INT NOT NULL,
    alert_id INT NOT NULL,
    title VARCHAR(80) NOT NULL,
    content VARCHAR(800) NOT NULL,
    read_at DATETIME NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_notice_user FOREIGN KEY (user_id) REFERENCES users (id),
    CONSTRAINT fk_notice_alert FOREIGN KEY (alert_id) REFERENCES alerts (id)
);
CREATE INDEX idx_notice_read ON notices (read_at, created_at);

CREATE TABLE audit_logs (
    id INT NOT NULL AUTO_INCREMENT,
    actor_id INT NOT NULL,
    action VARCHAR(60) NOT NULL,
    detail VARCHAR(800) NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_audit_actor FOREIGN KEY (actor_id) REFERENCES users (id)
);

CREATE TABLE sessions (
    token_hash CHAR(64) NOT NULL,
    user_id INT NOT NULL,
    expires_at DATETIME NOT NULL,
    PRIMARY KEY (token_hash),
    CONSTRAINT fk_session_user FOREIGN KEY (user_id) REFERENCES users (id)
);
CREATE INDEX idx_session_expiry ON sessions (expires_at);
