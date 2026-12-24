CREATE TABLE IF NOT EXISTS snapshot_disputes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  term_id INT NOT NULL,
  student_id INT NOT NULL,
  snapshot_id INT NOT NULL,
  metric ENUM('gpa','failed','credits','attendance') NOT NULL,
  proposed_value DECIMAL(5,2) NOT NULL,
  reason VARCHAR(500) NOT NULL,
  status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  reviewer_id INT,
  review_comment VARCHAR(500),
  reviewed_at DATETIME,
  result_snapshot_id INT,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  pending_slot TINYINT GENERATED ALWAYS AS (CASE WHEN status='pending' THEN 1 ELSE NULL END) STORED,
  CONSTRAINT fk_dispute_source FOREIGN KEY (snapshot_id,term_id,student_id) REFERENCES snapshots(id,term_id,student_id),
  CONSTRAINT fk_dispute_result FOREIGN KEY (result_snapshot_id,term_id,student_id) REFERENCES snapshots(id,term_id,student_id),
  CONSTRAINT fk_dispute_reviewer FOREIGN KEY (reviewer_id) REFERENCES users(id),
  UNIQUE KEY uq_dispute_active (term_id,student_id,metric,pending_slot),
  KEY idx_disputes_term_queue (term_id,status,id),
  CHECK (proposed_value BETWEEN 0 AND 100),
  CHECK ((status='approved')=(result_snapshot_id IS NOT NULL)),
  CHECK ((status='pending' AND reviewer_id IS NULL AND reviewed_at IS NULL AND review_comment IS NULL)
    OR (status<>'pending' AND reviewer_id IS NOT NULL AND reviewed_at IS NOT NULL AND review_comment IS NOT NULL))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='学生指标异议及更正';

