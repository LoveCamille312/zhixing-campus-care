'use strict';

const gradeText=result=>result.level?lv[result.level]+'预警':'未命中';
const gradeBadge=result=>result.level?level(result.level):'<span class="tag closed">未命中</span>';
const academicBounds={gpa:4,failed:50,credits:100,attendance:100};
const disputeLabels={pending:'待审核',approved:'已更正',rejected:'未采纳'};
const disputeBadge=d=>'<span class="tag '+({pending:'pending',approved:'closed',rejected:'red'}[d.status])+'">'+disputeLabels[d.status]+'</span>';
let lastBacktest;
let timelineMetric='gpa';
let timelineStudent;
let timelineMarkerGroups=[];

function ruleBacktest(){
  const rules=D.rules.filter(r=>r.enabled);
  if(!rules.length)return popup('规则回测',empty('请先启用一条规则'));
  const term=get(D.terms,D.termId);
  const asOf=schoolDay()<term.endDate&&schoolDay()>=term.startDate?schoolDay():term.endDate;
  form('规则回测','rules/backtest',null,
    '<div class="boxlet"><b>用同一批历史记录比较两个阈值方案</b><p>学期：'+esc(term.name)+'。按截止日期当天或之前最近一次采集计算，基准使用现行启用规则，试算只替换所选规则的阈值。</p></div>'+
    pair(field('数据截止日期','asOf','type="date" min="'+term.startDate+'" max="'+term.endDate+'" value="'+asOf+'"'),
      select('要调整的规则','backtestRule',rules.map(r=>[r.id,r.name]),rules[0].id))+
    '<div id="trial-thresholds">'+trialInputs(rules[0])+'</div>','开始回测');
}
function trialInputs(rule){
  return '<div class="trial-thresholds">'+rule.conditions.map((condition,i)=>
    num(metrics[condition.metric]+' '+condition.op+'（现行 '+condition.value+units[condition.metric]+'）',
      'threshold-'+i,condition.value,0,academicBounds[condition.metric],condition.metric==='failed'?1:.01)).join('')+'</div>';
}
function backtestResults(result,view='changed'){
  lastBacktest=result;
  const {counts,term,asOf,rule}=result;
  const comparison=view==='all'?result.details:result.details.filter(r=>r.before.level!==r.after.level||r.before.names.join('\0')!==r.after.names.join('\0'));
  const totals=[['基准命中',counts.before],['方案命中',counts.after],['等级升高',counts.increase],['等级降低',counts.decrease]];
  const breakdown='<div class="scenario-totals">'+totals.map(([label,n])=>'<div><small>'+label+'</small><strong>'+n+' 人</strong></div>').join('')+'</div>';
  const listing=table(['学生','班级','采集记录','基准规则','试算方案','指标实测'],comparison.map(r=>[
    esc(r.name)+' <small>'+esc(r.studentNo)+'</small>',esc(r.className),collectionLabel(r.version),
    gradeBadge(r.before)+'<small class="scenario-rules">'+esc(r.before.names.join('、')||'—')+'</small>',
    gradeBadge(r.after)+'<small class="scenario-rules">'+esc(r.after.names.join('、')||'—')+'</small>',
    Object.keys(metrics).map(metric=>esc(metrics[metric]+' '+r.scores[metric]+units[metric])).join('<br>')
  ]));
  popup('规则回测结果','<p class="scenario-note">'+esc(term)+' · 截止 '+esc(asOf)+' · 无采集数据 '+counts.uncollected+' 人</p>'+
    '<p><b>'+esc(rule.name)+'</b>　试算条件 '+esc(conditionsText(rule))+'</p>'+breakdown+
    '<div class="inline split scenario-options"><div class="tabs">'+
    btn('有变化 '+counts.changes,null,'backtest-view','changed',view==='changed'?'selected':'')+
    btn('全部已采集 '+result.details.length,null,'backtest-view','all',view==='all'?'selected':'')+
    '</div>'+btn('重新回测',null,'backtest')+'</div>'+
    (comparison.length?listing:empty('此方案没有改变学生的等级或命中规则')),true);
}
function timelineEvents(studentId){
  const entries=D.snapshots.filter(s=>s.studentId===studentId).map(s=>({
    kind:'collection',createdAt:s.createdAt,label:collectionLabel(s.version),id:s.id,
    description:Object.keys(metrics).map(key=>metrics[key]+' '+s[key]+units[key]).join(' · ')
  }));
  for(const a of D.alerts.filter(candidate=>candidate.studentId===studentId)){
    for(const event of a.events){
      entries.push({kind:'case',createdAt:event.createdAt,label:event.action,id:a.id,
        description:'第'+a.cycle+'轮 · '+event.detail});
    }
  }
  for(const d of D.disputes.filter(item=>item.studentId===studentId&&item.reviewedAt)){
    entries.push({kind:'dispute',createdAt:d.reviewedAt,label:disputeLabels[d.status],id:d.id,
      description:metrics[d.metric]+' · '+d.reviewComment});
  }
  return entries.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
}
function academicChart(snapshots,metric,events){
  if(!snapshots.length)return empty('本学期暂无采集记录');
  const ordered=snapshots.slice().sort((a,b)=>a.version-b.version);
  const scaleMax=metric==='failed'?Math.max(4,...ordered.map(s=>s.failed)):academicBounds[metric];
  const keyEvents=events.filter(e=>e.kind==='dispute'||['生成预警','同学期再次预警','预警升级','完成阶段目标','解除预警'].includes(e.label));
  const stamp=value=>Date.parse(value.replace(' ','T')+'+08:00');
  const stamps=[...ordered,...keyEvents].map(row=>stamp(row.createdAt));
  const start=Math.min(...stamps),end=Math.max(...stamps);
  const x=value=>start===end?50:6+88*(stamp(value)-start)/(end-start);
  const overlap=new Map();
  for(const event of keyEvents){
    const slot=Math.round(x(event.createdAt)/3)*3;
    if(!overlap.has(slot))overlap.set(slot,[]);
    overlap.get(slot).push(event);
  }
  timelineMarkerGroups=[...overlap];
  const samples=ordered.map(s=>({x:x(s.createdAt),y:87-75*s[metric]/scaleMax,s}));
  const line=samples.map(({x,y},i)=>(i?'L':'M')+x+' '+y).join(' ');
  return '<div class="academic-chart" aria-label="'+metrics[metric]+'随采集次数变化">'+
    '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+
    [12,31,50,69,88].map(y=>'<path d="M0 '+y+'H100" class="academic-grid" vector-effect="non-scaling-stroke"/>').join('')+
    '<path d="'+line+'" class="academic-line" vector-effect="non-scaling-stroke"/></svg>'+
    '<span class="axis-top">'+scaleMax+units[metric]+'</span><span class="axis-bottom">0'+units[metric]+'</span>'+
    samples.map(({x,y,s})=>'<button class="academic-point" type="button" style="left:'+x+'%;top:'+y+'%" data-act="timeline-point" data-id="'+s.id+'" aria-label="'+collectionLabel(s.version)+' '+metrics[metric]+' '+s[metric]+units[metric]+'" title="'+collectionLabel(s.version)+' · '+s[metric]+units[metric]+'"></button>').join('')+
    timelineMarkerGroups.map(([position,group],i)=>'<button type="button" class="academic-marker" style="left:'+position+'%" data-act="timeline-events" data-id="'+i+'" aria-label="'+esc(group[0].label+(group.length>1?'等 '+group.length+' 项':'')+' '+time(group[0].createdAt))+'" title="'+esc(group.map(e=>e.label).join('、'))+'"></button>').join('')+
    '</div><div class="inline split scenario-note"><span>'+dateShort(new Date(start+28800000).toISOString())+'</span><span>'+dateShort(new Date(end+28800000).toISOString())+'</span></div>'+
    (keyEvents.length?'<p class="scenario-note">红点是采集数据，金点是预警、目标完成、解除或异议审核记录。</p>':'');
}
function timelineBody(studentId){
  const student=item(studentId),snapshots=D.snapshots.filter(s=>s.studentId===studentId),entries=timelineEvents(studentId);
  const term=get(D.terms,D.termId);
  return profileHead(student)+'<p class="scenario-note">'+esc(term.name)+' · '+snapshots.length+' 次采集 · '+entries.length+' 条记录</p>'+
    '<div class="boxlet"><div class="inline split academic-title"><b>指标变化</b><div class="tabs">'+
    Object.entries(metrics).map(([key,label])=>btn(label,null,'timeline-metric',key,key===timelineMetric?'selected':'')).join('')+
    '</div></div>'+academicChart(snapshots,timelineMetric,entries)+'</div>'+
    '<h3>采集与帮扶进程</h3>'+(!entries.length?empty('暂无采集或帮扶记录'):
      '<div class="timeline personal-timeline">'+entries.map(e=>'<div><b>'+esc(e.label)+'</b><small>'+time(e.createdAt)+'</small><p>'+esc(e.description)+'</p>'+
        (e.kind==='collection'?link('查看采集','timeline-point',e.id):e.kind==='case'?link('查看工单','case',e.id):link('查看审核','dispute-details',e.id))+'</div>').join('')+'</div>');
}
function showTimeline(studentId){
  if(timelineStudent!==studentId)timelineMetric='gpa';
  timelineStudent=studentId;
  popup('个人学业时间轴',timelineBody(studentId),true);
}
function showTimelineEventGroup(index){
  const group=timelineMarkerGroups[index]?.[1];
  if(!group)return;
  popup('时间轴事件',table(['时间','事件','记录','查看'],group.map(e=>[
    time(e.createdAt),esc(e.label),esc(e.description),link(e.kind==='case'?'查看工单':'查看审核',e.kind==='case'?'case':'dispute-details',e.id)
  ])),true,'<div class="preview-actions">'+btn('返回时间轴','ArrowLeft','timeline',timelineStudent)+'</div>');
}
function showTimelinePoint(snapshotId){
  const s=get(D.snapshots,snapshotId);
  if(!s)return;
  popup(collectionLabel(s.version),'<p>'+time(s.createdAt)+(s.id===latest(s.studentId)?.id?' · 最新采集':'')+'</p>'+numbers(s),false,
    '<div class="preview-actions">'+btn('返回时间轴','ArrowLeft','timeline',s.studentId)+'</div>');
}
function ownDisputeForm(snapshotId){
  const snapshots=D.snapshots.filter(s=>s.studentId===D.me.id);
  if(!current()||!snapshots.length)return popup('提交指标异议',empty('当前学期暂无可申请更正的采集记录'));
  const initial=get(snapshots,snapshotId)||snapshots[0];
  form('提交指标异议','disputes/open',null,
    '<div class="boxlet"><b>请选择你认为有误的记录</b><p>采纳后会追加一条更正记录，原采集及历史预警依据仍可查阅。</p></div>'+
    select('采集记录','sourceSnapshot',snapshots.map(s=>[s.id,collectionLabel(s.version)+' · '+time(s.createdAt)]),initial.id)+
    pair(select('有异议的指标','disputeMetric',Object.entries(metrics),'gpa'),num('建议更正为','proposedValue','',0,4,.01))+
    '<p class="scenario-note" id="dispute-source">原记录 GPA '+initial.gpa+'</p>'+
    area('异议说明','reason','写明数据有误的原因，例如核对过的课程或考勤记录'),
    '提交审核');
}
function syncDisputeFields(){
  const formEl=modal.querySelector('form[data-form="disputes/open"]');
  const value=formEl.elements.proposedValue,metric=formEl.elements.disputeMetric.value;
  const snapshot=get(D.snapshots,formEl.elements.sourceSnapshot.value);
  value.max=academicBounds[metric];value.step=metric==='failed'?1:.01;value.value='';
  $('#dispute-source').textContent='原记录 '+metrics[metric]+' '+snapshot[metric]+units[metric];
}
function disputesPage(){
  const admin=role==='admin';
  const statusKey=filters.dispute||'all';
  const data=statusKey==='all'?D.disputes:D.disputes.filter(d=>d.status===statusKey);
  const choices=[['all','全部'],...Object.entries(disputeLabels)];
  const tabs=choices.map(([id,label])=>btn(label,null,'dispute-filter',id,statusKey===id?'selected':'')).join('');
  return heading(admin?'指标异议审核':'我的指标异议',
    admin?'核对原采集和最新数据，采纳后追加更正记录':'查看每次申请和老师的审核意见',
    !admin&&current()&&latest(D.me.id)?btn('提出指标异议','MessageSquare','dispute-open','','primary'):'')+
    '<section class="box">'+title('异议记录','<div class="tabs">'+tabs+'</div>')+
    table(['学生','采集记录','异议指标','建议值','申请时间','状态','操作'],data.map(d=>[
      esc(item(d.studentId)?.name||'—'),collectionLabel(d.sourceVersion),metrics[d.metric],
      d.proposedValue+units[d.metric],time(d.createdAt),disputeBadge(d),
      link(admin&&current()&&d.status==='pending'?'审核':'详情',admin&&current()&&d.status==='pending'?'dispute-review':'dispute-details',d.id)
    ]))+'</section>';
}
function disputeDetails(disputeId){
  const d=get(D.disputes,disputeId);
  if(!d)return;
  const source=get(D.snapshots,d.snapshotId);
  popup('指标异议详情','<div class="boxlet"><b>'+esc(item(d.studentId)?.name)+' · '+metrics[d.metric]+'</b> '+disputeBadge(d)+
    '<p>'+collectionLabel(d.sourceVersion)+' · 原值 '+(source?.[d.metric]??'—')+units[d.metric]+' · 建议值 '+d.proposedValue+units[d.metric]+'</p>'+
    '<small>'+time(d.createdAt)+'</small><p>'+esc(d.reason)+'</p></div>'+
    (d.reviewedAt?'<h3>审核意见</h3><p>'+esc(d.reviewComment)+'</p><small>'+esc(d.reviewerName)+' · '+time(d.reviewedAt)+
      (d.resultVersion?' · 更正为'+collectionLabel(d.resultVersion):'')+'</small>':'<p class="scenario-note">等待审核。</p>'));
}
async function openDisputeReview(disputeId){
  const d=get(D.disputes,disputeId);
  const p=await call('disputes/preview',{termId:D.termId,disputeId:d.id});
  const suffix=units[d.metric];
  const choices=p.latest===p.proposed?[['rejected','驳回，最新采集已为建议值']]:
    [['','请选择审核结果'],['approved','采纳并追加更正记录'],['rejected','驳回并保留说明']];
  form('审核指标异议','disputes/resolve',d.id,
    '<div class="boxlet"><b>'+esc(item(d.studentId)?.name)+' · '+metrics[d.metric]+'</b><p>'+esc(d.reason)+'</p></div>'+
    table(['异议来源','当前最新值','申请更正为'],[[collectionLabel(p.sourceVersion)+' · '+p.source+suffix,collectionLabel(p.latestVersion)+' · '+p.latest+suffix,p.proposed+suffix]])+
    '<div class="boxlet"><b>更正影响预览</b><p>'+gradeText(p.before)+' → '+gradeText(p.after)+'</p><p>'+esc(p.impact)+'</p></div>'+
    '<input type="hidden" name="latestId" value="'+p.latestId+'">'+
    select('审核结果','decision',choices)+area('审核意见','comment','记录核验依据，学生可查看'),
    '提交审核');
}
async function submitCourseTool(key,data,id){
  if(key==='rules/backtest'){
    const rule=get(D.rules,data.backtestRule);
    const thresholds=rule.conditions.map((condition,i)=>Number(data['threshold-'+i]));
    backtestResults(await call(key,{termId:D.termId,ruleId:rule.id,asOf:data.asOf,thresholds}));
    return;
  }
  if(key==='disputes/open'){
    await call(key,{termId:D.termId,snapshotId:Number(data.sourceSnapshot),metric:data.disputeMetric,value:Number(data.proposedValue),reason:data.reason});
    await reload();
    navigate('disputes');
    toast('异议已提交');
    return;
  }
  const result=await call(key,{termId:D.termId,disputeId:id,latestId:Number(data.latestId),decision:data.decision,comment:data.comment});
  await reload();
  if(result.version)popup('已追加更正记录','<p>'+collectionLabel(result.version)+'已保存。可继续预览本学期预警检测。</p>',false,
    '<div class="preview-actions">'+btn('查看预警预览','ScanLine','scan','','primary')+'</div>');
  else {modal.close();toast('审核意见已保存');}
}

