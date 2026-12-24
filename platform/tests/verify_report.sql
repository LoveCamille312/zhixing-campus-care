-- 知行 · 实验报告第 4、7 章的只读复核查询
-- 在已初始化、已选中的项目库中执行，建议使用独立查询窗口。
-- 注释所列数值对应原始演示数据。录入、扫描或审批后，业务统计会相应变化。

-- 1. 版本、表、列、约束、视图、触发器和存储过程。
SELECT DATABASE() AS db_name, VERSION() AS db_version;
SELECT table_type, COUNT(*) AS n
FROM information_schema.tables
WHERE table_schema = DATABASE()
GROUP BY table_type;

SELECT COUNT(*) AS base_table_columns
FROM information_schema.columns c
JOIN information_schema.tables t USING (table_schema, table_name)
WHERE c.table_schema = DATABASE() AND t.table_type = 'BASE TABLE';

SELECT constraint_type, COUNT(*) AS n
FROM information_schema.table_constraints
WHERE table_schema = DATABASE()
GROUP BY constraint_type;

SELECT 'TRIGGER' AS object_type, trigger_name AS object_name
FROM information_schema.triggers WHERE trigger_schema = DATABASE()
UNION ALL
SELECT routine_type, routine_name
FROM information_schema.routines WHERE routine_schema = DATABASE();

-- 2. 三个普通索引。待审批队列初始执行计划命中 idx_alert_queue。
SELECT table_name, index_name, GROUP_CONCAT(column_name ORDER BY seq_in_index) AS index_cols
FROM information_schema.statistics
WHERE table_schema = DATABASE() AND LEFT(index_name, 4) = 'idx_'
GROUP BY table_name, index_name;

EXPLAIN SELECT id, updated_at FROM alerts
WHERE status = 'review'
ORDER BY updated_at DESC LIMIT 10;

-- 3. 选定学期时分清全部版本与逐人最新版本。
SELECT (SELECT COUNT(*) FROM classes) AS class_count,
       (SELECT COUNT(*) FROM students) AS student_count,
       (SELECT COUNT(*) FROM mentors) AS mentor_count,
       (SELECT COUNT(*) FROM snapshots WHERE term_id = 3) AS all_versions,
       (SELECT COUNT(*) FROM v_latest_snapshot WHERE term_id = 3) AS latest_versions;

-- 4. 初始结果共 28 行，按 student_id 去重后为 16 名学生。
CALL sp_rule_hits(3);

-- 5. 各学期预警状态。第 3 学期共 32 单，未解除 20 单，其中 4 单待审批。
SELECT term_id, COUNT(*) AS total,
       SUM(status = 'pending') AS pending, SUM(status = 'active') AS active,
       SUM(status = 'review') AS review, SUM(status = 'closed') AS closed
FROM alerts GROUP BY term_id ORDER BY term_id;

SELECT level_id, COUNT(*) AS total, SUM(status <> 'closed') AS unresolved
FROM alerts WHERE term_id = 3 GROUP BY level_id ORDER BY level_id;

-- 6. 同一预警单的定级快照和最新版本。初始第 77 单为挂科 2 门降至 0 门。
SELECT a.id, s.version, s.failed, s.gpa, v.version AS new_ver,
       v.failed AS new_failed, v.gpa AS new_gpa, a.status
FROM alerts a
JOIN snapshots s ON s.id = a.snapshot_id
JOIN v_latest_snapshot v ON v.student_id = a.student_id
                        AND v.term_id = a.term_id
WHERE a.id = 77;

-- 7. 逐一比对尚未解除的预警。初始待审批的 4 个学生编号都没有出现在第 4 项结果里。
SELECT a.id, a.student_id, a.status, a.reason, v.version, v.failed,
       v.gpa, v.credits, v.attendance
FROM alerts a
JOIN v_latest_snapshot v ON v.student_id = a.student_id AND v.term_id = a.term_id
WHERE a.term_id = 3 AND a.status <> 'closed'
ORDER BY a.status, a.student_id;
