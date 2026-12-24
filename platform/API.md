# 学业预警 API

浏览器同源 JSON 请求，POST 均用 Content-Type application/json 并附带对象（无参数传 {}）。登录成功设置 HTTP-only cookie，登录有效期 8 小时。POST 成功返回 {ok:true,...}，随后刷新 GET。失败返回 HTTP 400 / 401 / 403 / 404 / 409 / 500 及 {error:中文原因}。日期为 YYYY-MM-DD，时间戳为北京时间 YYYY-MM-DD HH:mm:ss，id、数值均为数字，布尔值为 true / false，未填可选值为 null。

- POST /api/login {username,password} 返回 {ok:true,me}。演示用户名 admin、mentor、student，密码均为 Campus@2026。
- POST /api/logout {}
- GET /api/state?termId=3 缺省当前学期，返回按角色过滤后的以下对象。仅当前学期可写业务。学生只见本人，帮扶人只见派给自己的学生及相应工单。rules、scans 仅管理员可见，其他角色为空数组。

```js
{
 me:{id,username,name,role}, // admin mentor student
 terms:[{id,name,startDate,endDate,current}], // 例 2026 秋季学期
 termId, // 选中学期
 classes:[{id,name}],
 students:[{id,name,studentNo,classId,className}],
 mentors:[{id,name,title}], // title 为导师/学长/教师
 snapshots:[{id,studentId,gpa,failed,credits,attendance,createdAt,version}], // 选中学期所有版本，id 降序，每位学生第一个是最新
 rules:[{id,name,level,mode,enabled,updatedAt,conditions:[{metric,op,value}]}],
 // level 1 黄 2 橙 3 红，mode 'all' 或 'any'，metric 'failed' 挂科数 0-50 整数、'gpa' 0-4、'credits' 学分完成率百分数 0-100，'attendance' 出勤率 0-100，op '<' '<=' '=' '>=' '>'
 measures:[{id,name}],
 alerts:[{id,studentId,level,status,reason,snapshotId,createdAt,updatedAt,closedAt,
   // status pending 待派发 active 帮扶中 review 待审批 closed 已解除
   matches:[{scanId,snapshotId,createdAt,rule,scores}], // 管理员可见当时的规则和实测值，其余身份为空数组
   events:[{id,actorName,action,detail,createdAt}], // 历史，时间正序，action 为中文
   assignment:{id,mentorId,measureId,plan,dueDate,createdAt}, // 未派为 null
   records:[{id,content,progress,createdAt}], // 帮扶人跟踪，正序
   feedback:[{id,content,rating,createdAt}], // 学生反馈，正序
   evaluations:[{id,summary,score,createdAt,decision,comment,reviewedAt,reviewerName}] // 正序，decision 未审为 null，'approve' 或 'reject'
 }],
 notices:[{id,title,content,alertId,read,createdAt}], // 当前学期，时间倒序
 scans:[{id,createdAt,total,created,upgraded}] // 选中学期，时间倒序
}
```

## 写入操作

以下均为 POST，字段为必填，除非特别说明。学院演示系统采用一名学生每学期一单，解除后保留历史。建议支持点击查看已归档学期。

- 管理员 /api/rules {id?,name,level,mode,enabled,conditions:[{metric,op,value}]}，缺 id 新增，否则更新，条件 1–8 条。
- 管理员 /api/rules/toggle {id,enabled}
- 管理员 /api/snapshots {termId,studentId,gpa,failed,credits,attendance}，保存新版本，不覆盖旧版。
- 管理员 /api/scan {termId}，匹配最新快照，返回 {ok:true,total,created,upgraded}，升级待审批单时退回帮扶中。
- 管理员 /api/assign {alertId,mentorId,measureId,plan,dueDate}，待派发 → 帮扶中，截止日期不可早于今天。
- 管理员 /api/escalate {alertId,reason}，待派发或帮扶中升一级，红色封顶。
- 帮扶人 /api/records {alertId,content,progress}，帮扶中，进度整数 0–100。
- 学生 /api/feedback {alertId,content,rating}，帮扶中或待审批，评分整数 1–5。
- 帮扶人 /api/evaluate {alertId,summary,score}，至少一次跟踪记录后申请解除，效果分整数 0–100，帮扶中 → 待审批。
- 管理员 /api/review {alertId,evaluationId,decision,comment}，decision 为 'approve' 解除或 'reject' 驳回继续帮扶。
- 所有人 /api/read {id}，或 {termId} 标记该学期全部已读。
- 所有人 /api/password {oldPassword,newPassword}，8–64 位，修改后其他会话失效。

规则名称上限 60 字。plan、content、summary、comment、reason 上限 500 字。演示学期 1=2025 秋、2=2026 春、3=2026 秋，学生账号对应当前学期帮扶中案例，mentor 是其帮扶人。

## 数据口径

本项目采用一套固定的虚构学期日历。初始化时以 2026 年 12 月 16 日为演示日，2026 秋季学期处于当前状态。初始数据包含 72 名学生、6 名帮扶人、1 名管理员。当前学期 120 份指标记录对应 72 名学生，预警单共 32 张，待派发 6 张、帮扶中 10 张、待审批 4 张、已解除 12 张。历史两个学期分别有 24 和 28 张已解除预警单。用户操作会改变当前学期的业务数据。重新启动会保留已录入数据。

各角色使用自己的账号登录。演示管理员为陈静怡，帮扶人陆明哲，学生林知远，三者共享演示初始口令。另五位帮扶人可以用 mentor2 至 mentor6 登录，其他虚构学生使用各自学号登录，初始口令相同。这套账号和口令仅供本地演示，请勿在公网使用。

- 统计预警人数时，按学期内唯一的学生单据计数。未解除人数包含待派发、帮扶中和待审批。归档学期可以查阅通知并标记已读。
- 同一学生在同一学期内，每次采集递增版本。视图 v_latest_snapshot 选出最高版本，预警保留定级时使用的具体版本。授课指标持续改善时，历史预警不会自动消失。
- sp_rule_hits 返回每条启用规则的命中结果。规则内 all 取全部条件的逻辑与，any 取逻辑或。多条规则同时命中时先取最高等级，同级按规则编号升序决定展示原因。新建或升级时，alert_matches 留下当次所有命中规则与实测值的 JSON 副本。
- 扫描不自动降级或重新打开已解除工单。若扫描期间待审批预警触发更高等级，系统会记录驳回原因，退回帮扶中。人工升级允许待派发和帮扶中单据逐级上调。
- 申请人提交新评估时必须已有跟踪记录。审核人必须同时提交预警编号和有效的评估编号。每条评估只对应一个审批结论，驳回后可再评估。工单、评估、审批、时间线和通知由同一事务保存。

## 运行和测试

从 platform 目录启动本地实例。在另一个终端进入同一目录执行以下命令。

```powershell
# 运行集成测试。等价于 node --env-file=.runtime/db.env tests/integration.js
npm.cmd test

# 对主库运行只读答辩查询
node --env-file=.runtime/db.env tests/demo.js
```

如果选择自备 MySQL，需提前创建 campus_care 与 campus_care_test 两个空库，授予项目账户两个库的建表、视图、触发器、例程和数据操作权限，并提供 DB_HOST、DB_PORT、DB_USER、DB_PASSWORD。设置 DB_NAME 选择应用库，测试脚本会固定切换到 campus_care_test。使用需要校验服务器公钥的连接时，可用 DB_PUBLIC_KEY 指向管理员提供的 PEM 公钥。已配置进程环境变量时可直接运行 node tests/integration.js 和 node tests/demo.js。

测试使用真实 MySQL、独立测试库和随机本机 HTTP 端口，无须关闭页面服务。首次执行会初始化测试库，此后保留历史记录，每轮增加一名随机编号的虚构学生及一条演示规则。测试库演示用户需保留初始密码。测试不向主库写入记录。每组成功会显示 PASS，断言失败时返回非零退出码。最近一次执行记录见 tests/result.txt。

| 组次 | 关键输入或操作 | 预期结果 |
| --- | --- | --- |
| 01 | 查询 information_schema 元数据 | 23 张基本表、34 个外键约束，复合外键计一次 |
| 02 | 匿名读取、错误口令、三类用户分别登录 | 匿名和错误口令均返回 401，各角色只接收权限范围内的数据 |
| 03 | 写入历史学期、越权扫描、处理他人工单和通知 | 历史期返回 409，越权操作被拒绝 |
| 04 | 将演示学生预警从黄色升为橙色，提交 72 分评估后驳回 | 状态回到 active，审批历史保留 reject |
| 05 | 直接更新、删除快照，尝试由帮扶中跳到已解除 | MySQL 触发器按 SQLSTATE 45000 拦截 |
| 06 | 挂科数 1.5、出勤率 101、过往学期和正确指标 | 前三次被拦截，正确数据生成版本 1 |
| 07 | 新增规则、写入重复条件、修改及停启规则 | 重复条件使整笔事务回滚，停用后扫描不新增预警 |
| 08 | 学分完成率等于 98.67 且 GPA 小于等于 2.01，同时扫描两次 | 相同指标只产生一张黄色预警，新增数量分别为 0 和 1 |
| 09 | 非法日期、并发派发、尚无记录即申请解除 | 错误日期被拦截，两次派发只有一次成功，提前申请返回 409 |
| 10 | 进度 80%、学生评分 5、效果分 86 | 生成一条跟踪记录和一条反馈，状态转为 review |
| 11 | 待审批期间追加 GPA 1.90、挂科 2 门的版本 2 并重扫 | 自动升级橙色并退回，原申请有驳回记录 |
| 12 | 人工升至红色后再次升级，再写入改善版并扫描 | 已到上限时返回 409，不自动降级 |
| 13 | 再评估 95 分，提交旧申请编号，随后两次并发通过新申请 | 旧编号被拒，新申请仅一次成功，归档后停止写入 |
| 14 | 全部已读、修改密码、其他会话及登出后的请求 | 已读状态持久化，旧会话返回 401 |

## 答辩查询

tests/demo.sql 包含 10 组可单独解释的 SQL。先选中目标数据库，再执行开头的会话变量初始化。也可使用 tests/demo.js 在只读事务中依次执行全部语句。

1. 统计数据库对象和版本。
2. 按学期汇总快照、人数和预警状态。
3. 按风险等级汇总未解除学生的最新指标。
4. 回看演示学生命中当时的规则阈值及指标副本。
5. 逐版本比较历史快照与定级时采用的快照。
6. 调用存储过程重算当前命中列表，此步不向业务表写入记录。
7. 执行待派发清单查询和 EXPLAIN。初始数据中查询使用 idx_alert_queue，估算读取 6 行。执行计划可能随数据量和统计信息变化。
8. 关联事件表与用户表，重放演示学生的操作时间线。
9. 联结派发、措施、评估和审批，显示含未审批申请的明细。
10. 检查预警、派发、评估、审批、解除的先后顺序和历史归档状态。初始演示数据中六项异常数均为 0。

