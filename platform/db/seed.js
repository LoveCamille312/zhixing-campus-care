'use strict';
const { rows, insert } = require('../lib/db');
const { hashPassword } = require('../lib/password');
const { getRules } = require('../lib/state');

// 纯虚构数据。每学期先写指标，再调用真实匹配过程生成命中证据。
const names=('林知远 陈语桐 周子航 徐若宁 李明轩 夏雨晴 谢以安 何佳宁 赵思齐 杨书雅 温子谦 王梓涵 '+
 '孙逸飞 陆星遥 吴昱辰 江沐阳 郑思远 沈芷晴 高晨光 邱亦可 白奕帆 方雨萱 唐晓宇 宋一诺 '+
 '许景行 顾芊羽 乔俊熙 张予安 冯嘉树 苏晚晴 罗可欣 钟离川 刘星辰 丁乐妍 莫文博 蒋沐恩 '+
 '余知夏 郭航宇 朱梓晨 戴思涵 彭景云 崔雪宁 黄子昂 萧依然 周昊然 陈清越 林映雪 韩嘉言 '+
 '傅沐辰 康雨泽 袁可歆 蔡明朗 杜致远 江清溪 董宇航 孟新月 魏思成 肖亦辰 程心语 王若尧 '+
 '马云帆 谢安琪 潘子睿 程念一 田清扬 何雪菲 孟星野 江浩然 冯一宁 顾小满 叶思淼 卓远').split(' ');
const tutors=['陆明哲','许婉清','沈博文','周雨桐','韩书言','方景然'];
const measures=['课程专项辅导','一对一学业规划','同伴结对学习','考勤跟进','学习小组督导','阶段复习指导'];
const plans=[
 '每周三晚集中梳理薄弱知识点，完成两组基础练习，周末核对错题。',
 '一起核对培养方案和剩余学分，列出本学期每周可执行的课程清单。',
 '与高年级同学结对，每周完成一次课程复盘并交流学习笔记。',
 '核实缺勤原因，每周汇总到课情况，及时补齐缺课笔记和课堂练习。',
 '安排固定自习时间，按周检查作业提交和小组讨论参与情况。',
 '把复习任务拆为基础概念、典型例题和模拟测试三个阶段，每周跟进。'
];
const tracks=[
 '复习了两章基础概念，已找到计算题反复出错的原因。',
 '核对了学期学分缺口，明确了重点课程和每周学习目标。',
 '已完成首次结对答疑，并把本周笔记整理成共享文档。',
 '核实了缺勤原因，最近一周按时出勤，已补齐两次课堂笔记。',
 '已连续参加三次小组自习，作业按期提交。',
 '完成首轮知识梳理和限时练习，记录了需要再次讲解的题型。'
];
const replies=[
 '错题分类后复习更有针对性，下次想多练两道综合题。',
 '调整了课程优先级，已经按计划完成本周任务。',
 '学长讲解得很清楚，我会继续整理每周问题。',
 '已经调整作息并补齐遗漏的课程内容。',
 '小组复习让我更容易坚持，作业进度已经跟上了。',
 '模拟练习比上次提高了 12 分，下一步要控制答题时间。'
];
const outcomes=[
 '连续两次小测均及格，能够独立完成基础练习，建议解除并保持周复盘。',
 '补交任务已全部通过，学分计划执行正常，建议转为常规跟踪。',
 '已能独立整理课程重点，结对任务均按期完成，申请解除预警。',
 '近期到课正常，遗漏笔记已补齐，申请解除。',
 '近期按期完成作业，小组反馈良好，建议解除。',
 '模拟测验成绩稳定在合格线以上，阶段性目标已达成，建议解除。'
];
const rules=[
 ['课程挂科提醒',1,'all',[['failed','>=',1]]],
 ['学分进度偏慢',1,'all',[['credits','<',80]]],
 ['出勤不足',1,'all',[['attendance','<',85]]],
 ['绩点或挂科风险',2,'any',[['gpa','<',2],['failed','>=',2]]],
 ['学分与出勤双低',3,'all',[['credits','<',60],['attendance','<',75]]],
 ['多门课程未通过',3,'all',[['failed','>=',3]]]
];
const metrics={failed:['挂科数',50,'门'],gpa:['GPA',4,''],credits:['学分完成率',100,'%'],attendance:['出勤率',100,'%']};
const levels=['','黄色','橙色','红色'];
const date=(base,offset=0)=>new Date(Date.parse(base+'T00:00:00Z')+offset*86400000).toISOString().slice(0,10);
const stamp=(day,h=10,m=0)=>day+' '+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':00';
const riskOverrides=[
 {failed:1},{credits:74},{attendance:78},{failed:2,gpa:1.83},
 {gpa:1.95},{credits:55,attendance:72},{failed:3,gpa:1.58},{failed:2}
];
const starts=[-9,-9,-8,-8,-7,-7,-6,-6,-5,-5,-5,-5,-4,-4,-4,-4,-4,-3,-3,-3,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,0,0];
const ends=[-7,-7,-6,-5,-5,-4,-3,-3,-2,-1,-1,0];

module.exports=async function seed(c){
  const add=(name,data)=>insert(c,name,data);
  const account=async (id,username,name,role)=>add('users',{
    id,username,name,role,password_hash:await hashPassword('Campus@2026'),created_at:stamp('2025-08-31')
  });
  await account(1,'admin','陈静怡','admin');
  for(let i=0;i<tutors.length;i++){
    await account(11+i,i?'mentor'+(i+1):'mentor',tutors[i],'mentor');
    await add('mentors',{id:11+i,title:['导师','教师','导师','学长','教师','学长'][i]});
  }
  for(let i=0;i<3;i++) await add('classes',{id:i+1,name:'IEEE 荣誉 '+(i+1)+' 班',entry_year:2024});
  for(let i=0;i<names.length;i++){
    const no=String(2024901001+i);
    await account(101+i,i?no:'student',names[i],'student');
    await add('students',{id:101+i,class_id:1+Math.floor(i/24),student_no:no});
  }
  for(const [code,[name,max_value,unit]] of Object.entries(metrics)) await add('indicators',{code,name,max_value,unit});
  for(let id=1;id<=3;id++) await add('levels',{id,name:levels[id]});
  for(let i=0;i<measures.length;i++) await add('measures',{id:i+1,name:measures[i]});
  for(const [name,level_id,logic_mode,conditions] of rules){
    const rule_id=await add('rules',{name,level_id,logic_mode,updated_at:stamp('2025-09-01',8)});
    for(const [metric,op,threshold] of conditions) await add('rule_conditions',{rule_id,metric,op,threshold});
  }
  const definitions=await getRules(c);
  for(const [term_id,name,start_date,end_date,anchor,count] of [
    [1,'2025 秋季学期','2025-09-01','2026-01-18','2025-12-15',24],
    [2,'2026 春季学期','2026-02-23','2026-07-05','2026-06-08',28],
    [3,'2026 秋季学期','2026-09-01','2027-01-17','2026-12-14',32]
  ]){
    await add('terms',{id:term_id,name,start_date,end_date,is_current:term_id===3?1:null});
    const cases=[];
    // 以互素步长分散班级。当前学期第 16 例对应 student。
    for(let i=0;i<names.length;i++){
      const student_id=101+(72*5+(i-15)*17+(3-term_id)*11)%72;
      const healthy={gpa:+(2.32+((i*29+term_id*37)%164)/100).toFixed(2),failed:0,
        credits:82+(i*7+term_id)%19,attendance:88+(i*11+term_id)%13};
      const kind=(i+term_id)%8;
      const day=date(anchor,(starts[i]||0)*7+(i%2));
      const scores=i<count?{...healthy,...riskOverrides[kind]}:healthy;
      let version=1;
      const save=(values,day)=>add('snapshots',{term_id,student_id,version:version++,created_by:1,...values,created_at:stamp(day,8,18)});
      if(i<count) await save(healthy,date(start_date,5));
      const snapshot_id=await save(scores,i<count?day:date(start_date,20));
      if(i<count) cases.push({i,student_id,snapshot_id,day,scores,kind,healthy,save});
    }
    const [hits]=await rows(c,'CALL sp_rule_hits(?)',[term_id]);
    const batches=new Map();
    for(const {i,student_id,snapshot_id,day,scores,kind,healthy,save} of cases){
      const matched=hits.filter(h=>h.student_id===student_id);
      if(!matched.length) throw Error('预置快照未命中规则');
      const {level_id,name:ruleName}=matched[0];
      const values={failed:scores.failed+' 门',gpa:scores.gpa.toFixed(2),credits:scores.credits+'%',attendance:scores.attendance+'%'};
      const detail=definitions.find(r=>r.id===matched[0].rule_id).conditions.map(({metric:m})=>metrics[m][0]+' '+values[m]).join('、');
      const reason=ruleName+'（'+detail+'）';
      const created_at=stamp(day,9,12+i);
      const closed=term_id<3||i<12, review=closed||i>=22&&i<26,assigned=review||i<22;
      const status=closed?'closed':review?'review':assigned?'active':'pending';
      const end=term_id===3?date(anchor,(ends[i]||0)*7+(i%2)):date(day,15);
      const closed_at=closed?stamp(end,11,15):null;
      const evalDay=closed?date(end,-2):date(anchor,-(i%3+1));
      const recordDay=closed?date(day,4):date(anchor,-(i%5+4));
      const updated_at=closed_at||(review?stamp(evalDay,15):assigned?stamp(recordDay,i%4===1?14:19):created_at);
      const alert_id=await add('alerts',{term_id,student_id,snapshot_id,level_id,status,reason,created_at,updated_at,closed_at});
      if(!batches.has(day)) batches.set(day,await add('scans',{term_id,created_by:1,total:names.length,created:cases.filter(p=>p.day===day).length,created_at:stamp(day,9)}));
      for(const h of matched) await add('alert_matches',{alert_id,scan_id:batches.get(day),rule_id:h.rule_id,snapshot_id,
        evidence:JSON.stringify({rule:definitions.find(r=>r.id===h.rule_id),scores})});
      const event=(actor_id,action,detail,created_at)=>add('alert_events',{alert_id,actor_id,action,detail,created_at});
      const notify=(user_id,title,content,created_at,unread=false)=>add('notices',{user_id,alert_id,title,content,created_at,read_at:unread?null:created_at});
      await event(1,'生成预警',levels[level_id]+'预警 · '+reason,created_at);
      await notify(student_id,'新增'+levels[level_id]+'预警',reason,created_at,!assigned);
      const label=names[student_id-101];
      if(!assigned){
        await notify(1,'待派发帮扶',label+' · '+reason,created_at,i>=30);
        continue;
      }
      const mentor_id=i%3===0||i===22?11:12+i%5;
      const m=[0,1,3,5,2,3,0,4][kind];
      const assignedAt=stamp(date(day,1),10,15);
      const assignment_id=await add('assignments',{alert_id,mentor_id,measure_id:m+1,assigned_by:1,plan:plans[m],
        due_date:date(day,35),created_at:assignedAt});
      await event(1,'派发帮扶',tutors[mentor_id-11]+' · '+measures[m],assignedAt);
      await notify(mentor_id,'新的帮扶任务',label+' · '+measures[m],assignedAt,!review&&i%2===1);
      await notify(student_id,'已安排帮扶',tutors[mentor_id-11]+' · '+measures[m],assignedAt,!review);
      const at=stamp(recordDay,14);
      const progress=review?100:35+(i*17)%50;
      await add('records',{assignment_id,content:tracks[m],progress,created_at:at});
      await event(mentor_id,'更新记录',tracks[m],at);
      if(i%4!==1||review){
        const fb=stamp(recordDay,19);
        await add('feedback',{assignment_id,content:replies[m],rating:4+i%2,created_at:fb});
        await event(student_id,'学生反馈',replies[m],fb);
        await notify(mentor_id,'收到学生反馈',label+' · '+replies[m],fb,!review);
      }
      if(review){
        await save(healthy,date(evalDay,-1));
        const when=stamp(evalDay,15);
        const evaluation_id=await add('evaluations',{assignment_id,summary:outcomes[m],score:82+(i*5)%17,created_at:when});
        await event(mentor_id,'申请解除',outcomes[m],when);
        await notify(1,'解除申请待审核',label+' · '+outcomes[m],when,!closed);
        if(closed){
          const comment='核对最新指标和跟踪记录后，同意解除预警。';
          await add('reviews',{evaluation_id,reviewer_id:1,decision:'approve',comment,created_at:closed_at});
          await event(1,'解除预警',comment,closed_at);
          await notify(student_id,'预警已解除',comment,closed_at);
        }
      }
    }
  }
  await add('audit_logs',{actor_id:1,action:'初始化',detail:'导入三个学期的虚构案例'});
};
