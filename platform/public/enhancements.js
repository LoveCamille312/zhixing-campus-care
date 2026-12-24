'use strict';

const timingNames={late:'已逾期',soon:'3 天内到期',stale:'7 天未跟进'};
const importNames={new:'首次采集',update:'增加采集记录',same:'无变化',error:'有错误'};
const scanNames={new:'新增预警',recurrence:'复发预警',upgrade:'升级预警',unchanged:'仍命中',missing:'缺少采集记录'};
const timingBadges=a=>(a.timing||[]).map(key=>'<span class="tag '+(key==='late'?'red':'pending')+'">'+timingNames[key]+'</span>').join(' ');
const focusCase=()=>D.alerts.find(a=>a.status!=='closed')||D.alerts.reduce((latest,a)=>!latest||a.cycle>latest.cycle?a:latest,null);
let importDraft='';
let reportState;

function downloadTable(name,records){
  const serialise=value=>'"'+String(value??'').replace(/^([=+@\-\t\r])/,"'$1").replaceAll('"','""')+'"';
  const data=records.map(row=>row.map(serialise).join(',')).join('\r\n');
  const anchor=document.createElement('a');
  anchor.href=URL.createObjectURL(new Blob(['\uFEFF',data],{type:'text/csv;charset=utf-8'}));
  anchor.download=name+'.csv';
  anchor.click();
  setTimeout(()=>URL.revokeObjectURL(anchor.href),2000);
}

function openImport(previous=''){
  importDraft=previous;
  form('批量导入指标','import-preview',null,
    '<div class="boxlet"><b>先核对，再写入快照</b><p>每次可导入 120 行 UTF-8 CSV。百分比按 0–100 填写，不加百分号。</p>'+btn('下载 CSV 模板','Download','import-template')+'</div>'+
    '<label>选择 CSV 文件<input type="file" accept=".csv,text/csv" id="import-file"></label>'+
    '<label>CSV 内容<textarea name="csv" rows="6" maxlength="24000" required placeholder="学号,GPA,挂科数,学分完成率,出勤率">'+esc(previous)+'</textarea></label>',
    '预览导入');
}

function importReview(data){
  const titleText='导入预览';
  const note='<div class="boxlet"><b>首次采集 '+data.added+' 人 · 增加采集记录 '+data.changed+' 人 · 无变化 '+data.unchanged+' 人 · 有错误 '+data.errors+' 行</b><p>'+
    (data.errors?'请修正错误行后重新预览。':'确认后，所有变化会一次写入，已有历史快照可继续查阅。')+'</p></div>';
  const preview=table(['CSV 行号','学号','学生','状态','处理结果'],data.rows.map(row=>[
    row.line,esc(row.studentNo),esc(row.name||'—'),importNames[row.kind],row.errors?esc(row.errors.join('；')):collectionLabel(row.version)
  ]));
  popup(titleText,note+preview,true,
    '<div class="preview-actions">'+btn('返回编辑',null,'import-edit')+(data.errors?'':btn('确认导入','CheckCheck','import-commit',data.token,'primary'))+'</div>');
}

function markList(rows){
  return '<div class="preview-list">'+rows.map(row=>'<details class="proof"><summary>'+
    esc(row.name)+' · '+esc(row.studentNo)+(row.kind==='missing'?'':' · '+lv[row.level]+'预警 · '+collectionLabel(row.version))+'</summary>'+
    (row.kind==='missing'?'<p>该学生还没有本学期的采集记录。</p>':'<p>'+esc(row.reason)+'</p>'+
      table(['命中规则','阈值条件','当时实测'],row.rules.map(rule=>[esc(rule.name),esc(conditionsText(rule)),
        esc(rule.conditions.map(c=>metrics[c.metric]+' '+row.scores[c.metric]+units[c.metric]).join('，'))])))+'</details>').join('')+'</div>';
}

async function openScanPreview(){
  const data=await call('scan/preview',{termId:D.termId});
  const sets=Object.entries(scanNames).map(([kind,label])=>[label,data.items.filter(item=>item.kind===kind)]);
  const summary='<div class="boxlet"><b>已采集 '+data.total+' 人 · 当前命中 '+data.hit+' 人 · 缺少采集记录 '+data.missing+' 人</b><p>展开学生记录可核对规则阈值及实测值。确认后才会写入预警。</p></div>';
  const groups=sets.map(([label,items])=>'<section class="scan-group"><h3>'+label+' <span class="tag pending">'+items.length+'</span></h3>'+
    (items.length?markList(items):'<p class="muted">暂无</p>')+'</section>').join('');
  form('预警检测预览','scan',null,summary+groups+'<input type="hidden" name="token" value="'+data.token+'">','确认运行检测');
}

function timingOverview(){
  if(!current())return '';
  return '<div class="timing-overview">'+Object.entries(timingNames).map(([key,label])=>{
    const n=D.alerts.filter(a=>a.timing?.includes(key)).length;
    return btn(label+' '+n,key==='late'?'Clock':'Bell','timing',key);
  }).join('')+'</div>';
}

function stageGoals(a){
  if(!a.assignment)return '';
  const had=a.goals||[];
  const can=current()&&a.status==='active'&&role!=='student';
  const done=had.filter(g=>g.completedAt).length;
  return '<section class="goal-section"><div class="inline split"><h3>阶段目标 <small>'+done+' / '+had.length+'</small></h3>'+
    (can?link('添加目标','goal-add',a.id):'')+'</div>'+
    (had.length?'<ul class="goal-list">'+had.map(goal=>'<li><div>'+ic(goal.completedAt?'CircleCheck':'CircleDot',17)+
      '<div><b>'+esc(goal.title)+'</b><small>'+esc(goal.evidence||'等待跟进')+'</small></div></div>'+
      (can?btn(goal.completedAt?'重新开启':'标为完成',null,'goal-toggle',a.id+'-'+goal.id):'<span class="tag '+(goal.completedAt?'closed':'pending')+'">'+(goal.completedAt?'已完成':'待完成')+'</span>')+'</li>').join('')+
      '</ul>':'<p class="muted">暂无阶段目标</p>')+'</section>';
}

function openGoalForm(alertId,goalId){
  const a=get(D.alerts,alertId),goal=get(a.goals||[],goalId);
  if(!goal)return form('添加阶段目标','care/goal',alertId,field('目标内容','title','maxlength="100" placeholder="例如，完成两次课程答疑"'),'添加目标');
  const done=!goal.completedAt;
  form(done?'完成阶段目标':'重新开启阶段目标','care/goal',alertId,
    '<p>'+esc(goal.title)+'</p>'+area(done?'完成依据':'重新开启原因','note','填写具体事实，最多 300 字')+
    '<input name="goalId" type="hidden" value="'+goal.id+'"><input name="done" type="hidden" value="'+done+'">',
    done?'确认完成':'重新开启');
}

const reportColumns=['范围','预警轮次','已派发','已解除','平均首次响应（小时）','逾期率','GPA 平均变化','出勤率平均变化'];
const reportMetrics=['ids','lateIds','responseIds','pairedIds'];
const signed=n=>n==null?'—':(n>0?'+':'')+n;
function reportLines(groups,mode,interactive){
  return groups.map(row=>{
    const jump=(key,text)=>interactive&&row[key].length?link(text,'report-drill',[mode,row.id,key].join('/')):text;
    return [esc(row.name),jump('ids',row.cases),row.assigned,row.closed,
      jump('responseIds',row.firstResponseHours==null?'—':row.firstResponseHours+'（'+row.responseSample+' 例）'),
      jump('lateIds',row.lateRate==null?'—':row.lateRate+'%（'+row.late+'/'+row.assigned+'）'),
      jump('pairedIds',signed(row.gpaDelta)),jump('pairedIds',signed(row.attendanceDelta)+(row.attendanceDelta==null?'':' 个百分点'))];
  });
}

async function reportPage(){
  reportState=null;
  const panel=$('#report-body');
  try {
    const data=await call('reports',{termId:D.termId});
    if(!panel.isConnected)return;
    reportState=data;
    panel.innerHTML='<section class="box">'+title('班级对比',esc(get(D.terms,D.termId).name))+table(reportColumns,reportLines(data.classes,'class',true))+
      '</section><section class="box below">'+title('学期对比')+table(reportColumns,reportLines(data.terms,'term',true))+'</section>'+
      '<p class="report-note">首次响应从派发到首次跟踪。逾期以计划截止日和首次提交解除的日期比较，尚未提交的按统计截止日比较。指标变化按每轮首次预警与解除时快照配对，仅统计有完整快照的已解除工单。往期以学期结束日为统计截止。</p>';
  }catch(error){if(panel.isConnected)panel.textContent=error.message;}
}

