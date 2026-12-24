-- 知行平台答辩演示查询（MySQL 8.0）
-- 选中目标数据库后整份执行。只读查询，SET 仅设置本连接的会话变量。
-- 若使用自带本地实例，可在 platform 下运行 node --env-file=.runtime/db.env tests/demo.js
SET NAMES utf8mb4;
SET @term := (SELECT id FROM terms WHERE is_current=1);
SET @student := (SELECT id FROM users WHERE username='student');
SET @alert := (SELECT id FROM alerts WHERE student_id=@student AND term_id=@term);

-- 01 连接与对象数量。外键按约束名称计数，复合外键计一次。
SELECT VERSION() AS 数据库版本,DATABASE() AS 当前库,CURRENT_DATE() AS 系统日期,
 (SELECT COUNT(*) FROM information_schema.tables WHERE table_schema=DATABASE() AND table_type='BASE TABLE') AS 基本表,
 (SELECT COUNT(*) FROM information_schema.referential_constraints WHERE constraint_schema=DATABASE()) AS 外键,
 (SELECT COUNT(*) FROM information_schema.views WHERE table_schema=DATABASE()) AS 视图,
 (SELECT COUNT(*) FROM information_schema.triggers WHERE trigger_schema=DATABASE()) AS 触发器,
 (SELECT COUNT(*) FROM information_schema.routines WHERE routine_schema=DATABASE() AND routine_type='PROCEDURE') AS 存储过程;

-- 02 学期业务量。基于预聚合统计快照，不会因一名学生有多个版本而重复计算预警。
WITH per_term AS (
 SELECT term_id,COUNT(*) n,COUNT(DISTINCT student_id) students FROM snapshots GROUP BY term_id
)
SELECT t.name AS 学期,x.students AS 已采集人数,x.n AS 快照数量,COUNT(a.id) AS 预警数,
       SUM(a.status='pending') AS 待派发,SUM(a.status='active') AS 帮扶中,
       SUM(a.status='review') AS 待审批,SUM(a.status='closed') AS 已解除
FROM terms t JOIN per_term x ON x.term_id=t.id LEFT JOIN alerts a ON a.term_id=t.id
GROUP BY t.id,t.name,x.students,x.n ORDER BY t.id;

-- 03 每人仅采用最新一版快照，查看当前未解除风险分布。
SELECT l.name AS 等级,COUNT(a.id) AS 人数,ROUND(AVG(s.gpa),2) AS 平均绩点,
       ROUND(AVG(s.credits),2) AS 平均学分完成率,ROUND(AVG(s.attendance),2) AS 平均出勤率
FROM levels l LEFT JOIN alerts a ON a.level_id=l.id AND a.term_id=@term AND a.status<>'closed'
LEFT JOIN v_latest_snapshot s ON s.student_id=a.student_id AND s.term_id=a.term_id
GROUP BY l.id,l.name ORDER BY l.id DESC;

-- 04 改过规则后仍可从证据副本还原定级依据。
SELECT a.id AS 预警号,u.name AS 学生,s.version AS 快照版本,
       m.evidence->>'$.rule.name' AS 命中规则,m.evidence->>'$.rule.mode' AS 组合方式,
       m.evidence->>'$.rule.conditions' AS 原始阈值,m.evidence->>'$.scores' AS 当时指标
FROM alert_matches m JOIN alerts a ON a.id=m.alert_id
JOIN snapshots s ON s.id=m.snapshot_id JOIN users u ON u.id=a.student_id
WHERE a.id=@alert ORDER BY m.id;

-- 05 演示学生各版本，比较变化和定级依据。
SELECT s.version AS 版本,s.created_at AS 录入时间,s.gpa AS 绩点,s.failed AS 挂科数,
       s.credits AS 学分完成率,s.attendance AS 出勤率,
       IF(a.snapshot_id=s.id,'是','否') AS 是否定级依据
FROM snapshots s LEFT JOIN alerts a ON a.student_id=s.student_id AND a.term_id=s.term_id
WHERE s.term_id=@term AND s.student_id=@student ORDER BY s.version;

-- 06 过程仅计算当下命中。返回多行表示多条规则命中同一学生，写入时按最高等级择一。
CALL sp_rule_hits(@term);

-- 07 查询当前最新五条待派发工单，随后查看优化器所选索引和访问行数。
SELECT id AS 预警号,status AS 状态,updated_at AS 更新时间
FROM alerts WHERE status='pending' ORDER BY updated_at DESC LIMIT 5;
EXPLAIN SELECT id,status,updated_at
FROM alerts WHERE status='pending' ORDER BY updated_at DESC LIMIT 5;

-- 08 演示学生的事件时间线。id 解决同一秒内多事件的顺序问题。
SELECT e.created_at AS 时间,u.name AS 操作人,e.action AS 动作,e.detail AS 详情
FROM alert_events e JOIN users u ON u.id=e.actor_id
WHERE e.alert_id=@alert ORDER BY e.created_at,e.id;

-- 09 从预警、派发到效果评估和审批。审批采用左连接，保留待审批申请。
SELECT a.id AS 预警号,u.name AS 学生,p.name AS 帮扶人,m.name AS 帮扶措施,
       e.score AS 效果分,e.created_at AS 提交时间,
       CASE r.decision WHEN 'approve' THEN '通过' WHEN 'reject' THEN '驳回' ELSE '待审批' END AS 审批结果,
       r.comment AS 意见,r.created_at AS 审批时间
FROM alerts a JOIN users u ON u.id=a.student_id
JOIN assignments d ON d.alert_id=a.id JOIN users p ON p.id=d.mentor_id
JOIN measures m ON m.id=d.measure_id JOIN evaluations e ON e.assignment_id=d.id
LEFT JOIN reviews r ON r.evaluation_id=e.id
WHERE a.term_id=@term ORDER BY e.created_at DESC,e.id DESC LIMIT 10;

-- 10 时间顺序检查。任一项大于 0 时应回看预警与相关明细。
SELECT
  SUM(a.created_at>d.created_at) AS 先派发后预警,
  SUM(d.created_at>e.created_at) AS 先评估后派发,
  SUM(e.created_at>r.created_at) AS 先审批后申请,
  SUM(r.decision='approve' AND (a.closed_at IS NULL OR a.closed_at<r.created_at)) AS 先解除后通过,
  SUM(t.is_current IS NULL AND a.status<>'closed') AS 归档未结,
  SUM(a.created_at>NOW() OR a.updated_at>NOW()) AS 未来预警
FROM alerts a JOIN terms t ON t.id=a.term_id
LEFT JOIN assignments d ON d.alert_id=a.id LEFT JOIN evaluations e ON e.assignment_id=d.id
LEFT JOIN reviews r ON r.evaluation_id=e.id;
