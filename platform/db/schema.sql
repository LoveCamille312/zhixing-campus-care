-- MySQL 8.0.16+ • 连接指定的空数据库后执行。脚本不删除表或业务数据。
SET NAMES utf8mb4;
SET time_zone = '+08:00';

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '用户号',
  username VARCHAR(40) NOT NULL UNIQUE COMMENT '登录名',
  password_hash VARCHAR(180) NOT NULL COMMENT '加盐密码哈希',
  name VARCHAR(40) NOT NULL COMMENT '姓名',
  role ENUM('admin','mentor','student') NOT NULL COMMENT '角色',
  enabled BOOLEAN NOT NULL DEFAULT TRUE COMMENT '是否启用',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户';

CREATE TABLE IF NOT EXISTS classes (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '班级号',
  name VARCHAR(60) NOT NULL UNIQUE COMMENT '班级名称',
  entry_year SMALLINT NOT NULL COMMENT '入学年'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='行政班';

CREATE TABLE IF NOT EXISTS students (
  id INT PRIMARY KEY COMMENT '学生用户号',
  student_no VARCHAR(20) NOT NULL UNIQUE COMMENT '学号',
  class_id INT NOT NULL COMMENT '班级号',
  CONSTRAINT fk_student_user FOREIGN KEY (id) REFERENCES users(id),
  CONSTRAINT fk_student_class FOREIGN KEY (class_id) REFERENCES classes(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='学生';

CREATE TABLE IF NOT EXISTS mentors (
  id INT PRIMARY KEY COMMENT '帮扶人用户号',
  title VARCHAR(30) NOT NULL COMMENT '帮扶人类型',
  CONSTRAINT fk_mentor_user FOREIGN KEY (id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='帮扶人';

CREATE TABLE IF NOT EXISTS terms (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '学期号',
  name VARCHAR(40) NOT NULL UNIQUE COMMENT '学期名称',
  start_date DATE NOT NULL COMMENT '起始日期',
  end_date DATE NOT NULL COMMENT '截止日期',
  is_current BOOLEAN NULL UNIQUE COMMENT '当前为1，归档为空',
  CHECK (start_date < end_date),
  CHECK (is_current = 1 OR is_current IS NULL)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='学期';

CREATE TABLE IF NOT EXISTS snapshots (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '快照号',
  term_id INT NOT NULL COMMENT '学期号',
  student_id INT NOT NULL COMMENT '学生号',
  version INT NOT NULL COMMENT '学期内版本号',
  gpa DECIMAL(3,2) NOT NULL COMMENT '平均绩点',
  failed SMALLINT NOT NULL COMMENT '挂科数',
  credits DECIMAL(5,2) NOT NULL COMMENT '学分完成率百分数',
  attendance DECIMAL(5,2) NOT NULL COMMENT '出勤率百分数',
  created_by INT NOT NULL COMMENT '录入人',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '采集时间',
  UNIQUE KEY uq_snapshot_version (term_id,student_id,version),
  UNIQUE KEY uq_snapshot_owner (id,term_id,student_id),
  CONSTRAINT fk_snapshot_term FOREIGN KEY (term_id) REFERENCES terms(id),
  CONSTRAINT fk_snapshot_student FOREIGN KEY (student_id) REFERENCES students(id),
  CONSTRAINT fk_snapshot_author FOREIGN KEY (created_by) REFERENCES users(id),
  CHECK (version >= 1 AND gpa BETWEEN 0 AND 4 AND failed BETWEEN 0 AND 50),
  CHECK (credits BETWEEN 0 AND 100 AND attendance BETWEEN 0 AND 100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='指标快照';

CREATE TABLE IF NOT EXISTS indicators (
  code VARCHAR(16) PRIMARY KEY COMMENT '指标代码',
  name VARCHAR(30) NOT NULL UNIQUE COMMENT '指标名称',
  max_value DECIMAL(5,2) NOT NULL COMMENT '上限',
  unit VARCHAR(8) NOT NULL COMMENT '单位'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='指标字典';

CREATE TABLE IF NOT EXISTS levels (
  id TINYINT PRIMARY KEY COMMENT '等级号',
  name VARCHAR(20) NOT NULL UNIQUE COMMENT '风险等级名',
  CHECK (id BETWEEN 1 AND 3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='风险等级';

CREATE TABLE IF NOT EXISTS rules (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '规则号',
  name VARCHAR(60) NOT NULL UNIQUE COMMENT '规则名称',
  level_id TINYINT NOT NULL COMMENT '命中等级',
  logic_mode ENUM('all','any') NOT NULL COMMENT '全部或任一',
  enabled BOOLEAN NOT NULL DEFAULT TRUE COMMENT '是否启用',
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '修改时间',
  CONSTRAINT fk_rule_level FOREIGN KEY (level_id) REFERENCES levels(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='预警规则';

CREATE TABLE IF NOT EXISTS rule_conditions (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '条件号',
  rule_id INT NOT NULL COMMENT '规则号',
  metric VARCHAR(16) NOT NULL COMMENT '指标代码',
  op ENUM('<','<=','=','>=','>') NOT NULL COMMENT '比较符',
  threshold DECIMAL(5,2) NOT NULL COMMENT '阈值',
  UNIQUE KEY uq_condition (rule_id,metric,op,threshold),
  CONSTRAINT fk_condition_rule FOREIGN KEY (rule_id) REFERENCES rules(id),
  CONSTRAINT fk_condition_metric FOREIGN KEY (metric) REFERENCES indicators(code),
  CHECK (threshold BETWEEN 0 AND 100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='规则条件';

CREATE TABLE IF NOT EXISTS scans (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '批次号',
  term_id INT NOT NULL COMMENT '学期号',
  created_by INT NOT NULL COMMENT '发起人',
  total INT NOT NULL DEFAULT 0 COMMENT '扫描人数',
  created INT NOT NULL DEFAULT 0 COMMENT '新增数',
  upgraded INT NOT NULL DEFAULT 0 COMMENT '升级数',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '执行时间',
  CONSTRAINT fk_scan_term FOREIGN KEY (term_id) REFERENCES terms(id),
  CONSTRAINT fk_scan_author FOREIGN KEY (created_by) REFERENCES users(id),
  CHECK (created >= 0 AND upgraded >= 0 AND created + upgraded <= total)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='扫描批次';

CREATE TABLE IF NOT EXISTS alerts (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '预警号',
  student_id INT NOT NULL COMMENT '学生号',
  term_id INT NOT NULL COMMENT '学期号',
  level_id TINYINT NOT NULL COMMENT '当前等级',
  snapshot_id INT NOT NULL COMMENT '定级快照号',
  status ENUM('pending','active','review','closed') NOT NULL DEFAULT 'pending' COMMENT '处理状态',
  reason VARCHAR(500) NOT NULL COMMENT '预警原因',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '预警时间',
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  closed_at DATETIME NULL COMMENT '解除时间',
  UNIQUE KEY uq_alert_student_term (student_id,term_id),
  INDEX idx_alert_queue (status,updated_at),
  CONSTRAINT fk_alert_student FOREIGN KEY (student_id) REFERENCES students(id),
  CONSTRAINT fk_alert_term FOREIGN KEY (term_id) REFERENCES terms(id),
  CONSTRAINT fk_alert_level FOREIGN KEY (level_id) REFERENCES levels(id),
  CONSTRAINT fk_alert_snapshot FOREIGN KEY (snapshot_id,term_id,student_id) REFERENCES snapshots(id,term_id,student_id),
  CHECK ((status = 'closed') = (closed_at IS NOT NULL))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='预警单';

CREATE TABLE IF NOT EXISTS alert_matches (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '命中号',
  alert_id INT NOT NULL COMMENT '预警号',
  scan_id INT NOT NULL COMMENT '批次号',
  snapshot_id INT NOT NULL COMMENT '依据快照号',
  rule_id INT NOT NULL COMMENT '规则号',
  evidence JSON NOT NULL COMMENT '当次规则与实测值',
  UNIQUE KEY uq_match (alert_id,scan_id,rule_id),
  CONSTRAINT fk_hit_alert FOREIGN KEY (alert_id) REFERENCES alerts(id),
  CONSTRAINT fk_hit_scan FOREIGN KEY (scan_id) REFERENCES scans(id),
  CONSTRAINT fk_hit_snapshot FOREIGN KEY (snapshot_id) REFERENCES snapshots(id),
  CONSTRAINT fk_hit_rule FOREIGN KEY (rule_id) REFERENCES rules(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='命中依据';

CREATE TABLE IF NOT EXISTS alert_events (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '事件号',
  alert_id INT NOT NULL COMMENT '预警号',
  actor_id INT NOT NULL COMMENT '操作人',
  action VARCHAR(32) NOT NULL COMMENT '操作类型',
  detail VARCHAR(800) NOT NULL COMMENT '事件详情',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发生时间',
  CONSTRAINT fk_event_alert FOREIGN KEY (alert_id) REFERENCES alerts(id),
  CONSTRAINT fk_event_actor FOREIGN KEY (actor_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='预警事件';

CREATE TABLE IF NOT EXISTS measures (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '措施号',
  name VARCHAR(60) NOT NULL UNIQUE COMMENT '措施名'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='帮扶措施';

CREATE TABLE IF NOT EXISTS assignments (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '派发号',
  alert_id INT NOT NULL UNIQUE COMMENT '预警号',
  mentor_id INT NOT NULL COMMENT '帮扶人',
  measure_id INT NOT NULL COMMENT '措施号',
  assigned_by INT NOT NULL COMMENT '派发人',
  plan VARCHAR(500) NOT NULL COMMENT '帮扶计划',
  due_date DATE NOT NULL COMMENT '计划截止日',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '派发时间',
  CONSTRAINT fk_assign_alert FOREIGN KEY (alert_id) REFERENCES alerts(id),
  CONSTRAINT fk_assign_mentor FOREIGN KEY (mentor_id) REFERENCES mentors(id),
  CONSTRAINT fk_assign_measure FOREIGN KEY (measure_id) REFERENCES measures(id),
  CONSTRAINT fk_assign_admin FOREIGN KEY (assigned_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='派发单';

CREATE TABLE IF NOT EXISTS records (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '记录号',
  assignment_id INT NOT NULL COMMENT '派发号',
  content VARCHAR(500) NOT NULL COMMENT '跟踪内容',
  progress TINYINT NOT NULL COMMENT '进度百分数',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '记录时间',
  CONSTRAINT fk_record_assignment FOREIGN KEY (assignment_id) REFERENCES assignments(id),
  CHECK (progress BETWEEN 0 AND 100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='跟踪记录';

CREATE TABLE IF NOT EXISTS feedback (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '反馈号',
  assignment_id INT NOT NULL COMMENT '派发号',
  content VARCHAR(500) NOT NULL COMMENT '反馈内容',
  rating TINYINT NOT NULL COMMENT '满意度',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '提交时间',
  CONSTRAINT fk_feedback_assignment FOREIGN KEY (assignment_id) REFERENCES assignments(id),
  CHECK (rating BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='学生反馈';

CREATE TABLE IF NOT EXISTS evaluations (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '评估号',
  assignment_id INT NOT NULL COMMENT '派发号',
  summary VARCHAR(500) NOT NULL COMMENT '评估说明',
  score TINYINT NOT NULL COMMENT '效果评分',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '申请时间',
  CONSTRAINT fk_eval_assignment FOREIGN KEY (assignment_id) REFERENCES assignments(id),
  CHECK (score BETWEEN 0 AND 100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='效果评估';

CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '审批号',
  evaluation_id INT NOT NULL UNIQUE COMMENT '评估号',
  reviewer_id INT NOT NULL COMMENT '审批人',
  decision ENUM('approve','reject') NOT NULL COMMENT '审批决定',
  comment VARCHAR(500) NOT NULL COMMENT '审批意见',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '审批时间',
  CONSTRAINT fk_review_eval FOREIGN KEY (evaluation_id) REFERENCES evaluations(id),
  CONSTRAINT fk_review_admin FOREIGN KEY (reviewer_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='解除审批';

CREATE TABLE IF NOT EXISTS notices (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '通知号',
  user_id INT NOT NULL COMMENT '收件人',
  alert_id INT NOT NULL COMMENT '关联预警号',
  title VARCHAR(80) NOT NULL COMMENT '通知标题',
  content VARCHAR(800) NOT NULL COMMENT '通知正文',
  read_at DATETIME NULL COMMENT '已读时间',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发送时间',
  INDEX idx_notice_read (read_at,created_at),
  CONSTRAINT fk_notice_user FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT fk_notice_alert FOREIGN KEY (alert_id) REFERENCES alerts(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='站内通知';

CREATE TABLE IF NOT EXISTS audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '日志号',
  actor_id INT NOT NULL COMMENT '操作人',
  action VARCHAR(60) NOT NULL COMMENT '操作名称',
  detail VARCHAR(800) NOT NULL COMMENT '变更摘要',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '写入时间',
  CONSTRAINT fk_audit_actor FOREIGN KEY (actor_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='操作审计';

CREATE TABLE IF NOT EXISTS sessions (
  token_hash CHAR(64) PRIMARY KEY COMMENT '会话令牌摘要',
  user_id INT NOT NULL COMMENT '用户号',
  expires_at DATETIME NOT NULL COMMENT '过期时间',
  INDEX idx_session_expiry (expires_at),
  CONSTRAINT fk_session_user FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='登录会话';

CREATE OR REPLACE SQL SECURITY INVOKER VIEW v_latest_snapshot AS
SELECT s.id,s.term_id,s.student_id,s.version,s.gpa,s.failed,s.credits,s.attendance,s.created_at
FROM snapshots s
WHERE NOT EXISTS (
  SELECT 1 FROM snapshots n
  WHERE n.student_id=s.student_id AND n.term_id=s.term_id AND n.version>s.version
);

DROP TRIGGER IF EXISTS tr_alert_transition;
DROP TRIGGER IF EXISTS tr_snapshot_immutable;
DROP TRIGGER IF EXISTS tr_snapshot_no_delete;
DROP PROCEDURE IF EXISTS sp_rule_hits;
DELIMITER $$
CREATE TRIGGER tr_alert_transition BEFORE UPDATE ON alerts FOR EACH ROW
BEGIN
  IF OLD.status='closed' OR NEW.level_id<OLD.level_id
     OR NEW.student_id<>OLD.student_id OR NEW.term_id<>OLD.term_id THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='预警已归档，或尝试降级、修改归属';
  END IF;
  IF NEW.status<>OLD.status AND NOT (
    (OLD.status='pending' AND NEW.status='active') OR
    (OLD.status='active' AND NEW.status='review') OR
    (OLD.status='review' AND NEW.status IN ('active','closed'))
  ) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='预警状态转换不合法';
  END IF;
  IF NEW.status='closed' THEN
    SET NEW.closed_at=COALESCE(NEW.closed_at,CURRENT_TIMESTAMP);
  END IF;
END$$
CREATE TRIGGER tr_snapshot_immutable BEFORE UPDATE ON snapshots FOR EACH ROW
BEGIN
  SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='快照不可修改，请追加新版本';
END$$
CREATE TRIGGER tr_snapshot_no_delete BEFORE DELETE ON snapshots FOR EACH ROW
BEGIN
  SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='历史快照不可删除';
END$$

-- 跨学生与启用条件逐项取值，聚合命中数以实现“全部 / 任一”。
CREATE PROCEDURE sp_rule_hits(IN p_term INT)
SQL SECURITY INVOKER
READS SQL DATA
BEGIN
  WITH observed AS (
    SELECT s.student_id,s.id AS snapshot_id,r.id AS rule_id,r.name,r.level_id,r.logic_mode,
           c.op,c.threshold,CASE c.metric WHEN 'gpa' THEN s.gpa WHEN 'failed' THEN s.failed
           WHEN 'credits' THEN s.credits WHEN 'attendance' THEN s.attendance END AS val
    FROM v_latest_snapshot s CROSS JOIN rules r
    JOIN rule_conditions c ON c.rule_id=r.id
    WHERE s.term_id=p_term AND r.enabled=1
  ), compared AS (
    SELECT student_id,snapshot_id,rule_id,name,level_id,logic_mode,
           CASE op WHEN '<' THEN val<threshold WHEN '<=' THEN val<=threshold
                   WHEN '=' THEN val=threshold WHEN '>=' THEN val>=threshold
                   WHEN '>' THEN val>threshold ELSE 0 END AS hit
    FROM observed
  )
  SELECT student_id,snapshot_id,rule_id,name,level_id
  FROM compared GROUP BY student_id,snapshot_id,rule_id,name,level_id,logic_mode
  HAVING (logic_mode='all' AND MIN(hit)=1) OR (logic_mode='any' AND MAX(hit)=1)
  ORDER BY student_id,level_id DESC,rule_id;
END$$
DELIMITER ;
