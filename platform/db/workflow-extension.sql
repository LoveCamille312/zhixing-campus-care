CREATE TABLE IF NOT EXISTS assignment_goals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  assignment_id INT NOT NULL,
  title VARCHAR(100) NOT NULL,
  evidence VARCHAR(300) NOT NULL DEFAULT '',
  completed_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_assignment_goal (assignment_id,title),
  CONSTRAINT fk_goal_assignment FOREIGN KEY (assignment_id) REFERENCES assignments(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='阶段帮扶目标';

