'use strict'
// All API data is scoped by the server. A fresh state is loaded after each successful change.
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const app=$('#app'),modal=$('#modal')
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const ic=(name,n=18)=>`<svg width="${n}" height="${n}" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||ICONS.CircleHelp}</svg>`
const roles={admin:'管理员',mentor:'帮扶人',student:'学生'}
const statusText={pending:'待派发',active:'帮扶中',review:'待审批',closed:'已解除'}
const lv=['','黄色','橙色','红色'],metrics={gpa:'GPA',failed:'挂科数',credits:'学分完成率',attendance:'出勤率'}
const units={gpa:'',failed:' 门',credits:'%',attendance:'%'}
const tone=['','yellow','orange','red']
const nav={
  admin:[['工作空间',['home','LayoutDashboard','工作台'],['alerts','TriangleAlert','预警管理'],['care','HandHeart','帮扶跟踪'],['reviews','ClipboardCheck','解除审批']],['学业管理',['students','UsersRound','学生档案'],['snapshots','FileChartColumn','指标快照'],['rules','SlidersHorizontal','预警规则'],['report','ChartColumn','成效报表'],['disputes','ClipboardCheck','指标异议审核']]],
  mentor:[['工作空间',['home','LayoutDashboard','工作台'],['care','HeartHandshake','帮扶任务'],['reviews','FileCheck','解除申请'],['students','UsersRound','学生档案']]],
  student:[['工作空间',['home','LayoutDashboard','我的学业'],['care','HeartHandshake','我的帮扶'],['snapshots','FileChartColumn','指标快照'],['disputes','FilePenLine','我的指标异议']]]
}
const brand=`<div class="brand"><img src="/logo.svg?v=szu" width="41" height="41" alt=""><div><strong>知行</strong><small>学业预警与帮扶平台</small></div></div>`
// Use the light artwork in the supplied banner as a mask for the theme color.
const institutionMarks=`<div class="institution-marks">
  <img class="university-mark" src="/szu-university.png" width="433" height="148" alt="深圳大学">
  <span class="marks-divider" aria-hidden="true"></span>
  <svg class="college-mark" viewBox="0 0 625 133" width="625" height="133" role="img" aria-label="深圳大学人工智能学院">
    <defs>
      <filter id="college-mark-ink" color-interpolation-filters="sRGB">
        <feColorMatrix values="0 0 0 0 0
                               0 0 0 0 0
                               0 0 0 0 0
                               2 0 0 -.7 0" result="artwork-mask"/>
        <feFlood class="college-mark-color"/>
        <feComposite in2="artwork-mask" operator="in"/>
      </filter>
    </defs>
    <image href="/szu-ai-school.png" width="625" height="133" filter="url(#college-mark-ink)"/>
  </svg>
</div>`
const get=(o,id)=>o.find(x=>x.id==id)
const item=id=>get(D.students,id), current=()=>get(D.terms,D.termId).current
const latest=id=>D.snapshots.find(x=>x.studentId===id)
const collectionLabel=n=>n==null?'未采集':'第'+n+'次采集'
const collectionHint=student=>'<div class="collection-hint">'+ic('Info',17)+'<p>预警检测使用每位学生在本学期<strong>最新一次采集</strong>的数据。'+(student?'下方保留本学期的全部采集记录。':'点击采集次数或「采集历史」，可查看该学生的全部采集记录。')+'</p></div>'
const mentor=a=>get(D.mentors,a?.assignment?.mentorId)?.name||'未派发'
const measure=a=>get(D.measures,a?.assignment?.measureId)?.name||'待安排'
const schoolDay=(offset=0)=>new Date(Date.now()+28800000+86400000*offset).toISOString().slice(0,10)
const dateShort=t=>t?.slice(5,10).replace('-','/')||'—'
const time=t=>t?.slice(0,16)||'—'
const level=n=>`<span class="pill ${tone[n]}"><i></i>${lv[n]}预警</span>`
const status=s=>`<span class="tag ${s}">${statusText[s]}</span>`
const option=(v,label,s)=>`<option value="${esc(v)}" ${String(v)===String(s)?'selected':''}>${esc(label)}</option>`
const btn=(name,icon,act,id='',cls='')=>`<button type="button" class="btn ${cls}" data-act="${act}" data-id="${id}">${icon?ic(icon,16):''}${name}</button>`
const iconbtn=(icon,title,act,id='',cls='')=>`<button type="button" title="${title}" aria-label="${title}" class="icon-btn ${cls}" data-act="${act}" data-id="${id}">${ic(icon,19)}</button>`
const empty=(msg='暂无符合条件的记录')=>`<div class="empty">${ic('Inbox',36)}<span>${msg}</span></div>`
const link=(name,act,id='',arr=false)=>`<button class="link" type="button" data-act="${act}" data-id="${id}">${name}${arr?ic('ChevronRight',15):''}</button>`
const avatar=s=>`<span class="avatar a${s.id%6}">${esc(s.name.slice(0,1))}</span>`
const person=(s,act='profile',id=s.id)=>`<button class="person" type="button" data-act="${act}" data-id="${id}">${avatar(s)}<span>${esc(s.name)}<small>${esc(s.studentNo)}</small></span></button>`
const progress=a=>{let p=a.records.at(-1)?.progress??0;return `<div class="progress"><span><i style="width:${p}%"></i></span>${p}%</div>`}
let D,role,page='home',filters={},pageNo=1,todo='pending',weeks=8,toastTimeout,pending=false,requestId=0
function toast(msg,err=false){
  const el=$('#toast')
  el.innerHTML=ic(err?'CircleAlert':'CircleCheck',19)+esc(msg)
  el.className=err?'shown error':'shown'
  clearTimeout(toastTimeout)
  toastTimeout=setTimeout(()=>el.className='',3800)
}
async function call(path,body){
  const res=await fetch('/api/'+path,body?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}:{cache:'no-store'})
  const data=await res.json()
  if(!res.ok){
    if(res.status===401&&path!=='login'){login(); if(!D&&path==='state')return null}
    throw Error(data.error||'请求失败')
  }
  return data
}
async function reload(term=D?.termId){
  const n=++requestId
  const state=await call('state'+(term?'?termId='+Number(term):''))
  if(n!==requestId||!state)return
  D=state;role=D.me.role
  render()
}
function login(){
  modal.close();requestId++;D=null;page='home';role='';filters={};pageNo=1;todo='pending'
  document.title='登录 · 知行学业预警与帮扶平台'
  app.innerHTML=`<div class="login-view">
   <aside class="splash">${brand}<div class="welcome"><span class="honor">IEEE 荣誉班</span><h1>看见每一步成长</h1><p>汇集学业指标，及时发现风险，陪伴学生走出困境。</p></div></aside>
   <main class="login-side"><div class="signin"><div class="mobile-brand">${brand}</div>
     ${institutionMarks}<h1>欢迎登录</h1><p>使用平台账号进入你的工作空间</p>
     <form data-form="login"><label>账号<span class="input-icon">${ic('UserRound')}<input name="username" maxlength="40" autocomplete="username" placeholder="请输入账号" required></span></label>
     <label>密码<span class="input-icon">${ic('LockKeyhole')}<input name="password" type="password" autocomplete="current-password" placeholder="请输入密码" required maxlength="64">${iconbtn('Eye','显示或隐藏密码','eye')}</span></label>
     <div class="problem"></div><button class="btn primary wide">登录平台 ${ic('ArrowRight',18)}</button></form>
     <div class="or">演示账号快捷登录</div>
     <div class="quick">${[['admin','ShieldCheck'],['mentor','HandHeart'],['student','GraduationCap']].map(([id,icon])=>btn(roles[id],icon,'demo',id)).join('')}</div>
     <div class="hint">演示数据均为虚构，仅供课程设计使用</div>
    </div></main></div>`
}
function navigate(to,params={}){
  filters=params;page=to;pageNo=1
  modal.close();render();window.scrollTo(0,0)
}
const countStatus=s=>D.alerts.filter(x=>x.status===s).length
function render(){
 if(!D)return
 const unread=D.notices.filter(n=>!n.read).length
 const menu=[...nav[role],['个人中心',['notices','Bell','消息通知'],['account','Settings','账号设置']]]
 const group=menu.find(g=>g.slice(1).some(x=>x[0]===page))||menu[0]
 const active=group.slice(1).find(x=>x[0]===page)||group[1]
 page=active[0]; document.title=active[2]+' · 知行'
 const badges={notices:unread,disputes:role==='admin'&&D.disputes.filter(d=>d.status==='pending').length,reviews:role==='admin'&&countStatus('review'),care:role==='mentor'&&countStatus('active')}
 app.innerHTML=`<div class="shell">
 <div class="scrim" data-act="navtoggle"></div>
 <aside class="sidebar">${brand}<nav>${menu.map(([label,...links])=>`<div class="section-label">${label}</div>${links.map(([key,icon,label])=>`<button type="button" data-act="go" data-id="${key}" class="navitem ${page===key?'selected':''}" title="${label}">${ic(icon,19)}<span>${label}</span>${badges[key]?`<b>${badges[key]}</b>`:''}</button>`).join('')}`).join('')}</nav>
 <div class="school"><b>IEEE 荣誉班</b><small>学业支持中心</small></div>
 </aside><div class="body">
 <header><div class="crumb">${iconbtn('PanelLeft','展开或折叠菜单','navtoggle')}${institutionMarks}<span>${group[0]}</span>${ic('ChevronRight',15)}<b>${active[2]}</b></div>
 <div class="userbar"><label class="term">${ic('CalendarDays',16)}<select id="term" aria-label="切换学期">${D.terms.map(t=>option(t.id,t.name,D.termId)).join('')}</select>${ic('ChevronDown',14)}</label>
 <div class="bell">${iconbtn('Bell','消息通知','go','notices')}${unread?'<i></i>':''}</div>
 <div class="profile"><button class="me" data-act="profilemenu">${avatar(D.me)}<span>${esc(D.me.name)}<small>${roles[role]}</small></span>${ic('ChevronDown',15)}</button>
 <div class="popover" hidden>${btn('账号设置','Settings','go','account')}${btn('退出登录','LogOut','logout')}</div></div></div></header>
 <main class="main">${current()?'':`<div class="archive">${ic('Archive',17)} 正在查看历史学期，记录仅供查阅。${link('返回当前学期','current')}</div>`}
 <div id="content"></div></main></div></div>`
 content()
}
function content(){
 if(page==='home')$('#content').innerHTML=role==='student'?studentHome():dashboard()
 else if(page==='report'){ $('#content').innerHTML=heading('成效报表','比较不同班级和学期的帮扶结果',btn('导出报表','Download','report-export'))+'<div id="report-body" aria-live="polite">正在统计…</div>';reportPage() }
 else if(page==='disputes')$('#content').innerHTML=disputesPage()
 else if(page==='rules')$('#content').innerHTML=rulePage()
 else if(page==='notices')$('#content').innerHTML=notices()
 else if(page==='account')$('#content').innerHTML=account()
 else $('#content').innerHTML=listPage()
}
function heading(h,p,buttons=''){
 return `<div class="heading"><div><h1>${h}</h1><p>${p}</p></div><div class="actions">${buttons}</div></div>`
}
const exportBtn=()=>btn('导出数据','Download','export')
const scanBtn=()=>role==='admin'&&current()?btn('运行预警检测','ScanLine','scan','','primary'):''
const title=(name,right='')=>`<div class="box-title"><h2>${name}</h2>${right}</div>`
const dayNum=d=>Date.parse(d.slice(0,10)+'T00:00:00Z')/86400000
const asDate=n=>new Date(n*86400000).toISOString().slice(0,10)
function series(n){
 const dates=D.alerts.flatMap(a=>[a.createdAt,a.closedAt]).filter(Boolean).map(dayNum)
 const term=get(D.terms,D.termId)
 const end=current()&&schoolDay()<=term.endDate?Math.max(dayNum(schoolDay()),...dates):Math.max(dayNum(term.startDate),...dates)
 const start=end-((end+3)%7)-7*(n-1)
 return Array.from({length:n},(_,i)=>{
   const from=start+i*7
   const count=key=>D.alerts.filter(a=>a[key]&&dayNum(a[key])>=from&&dayNum(a[key])<from+7).length
   return {day:dateShort(asDate(from)),add:count('createdAt'),done:count('closedAt')}
 })
}
function trend(){
 const data=series(weeks),max=Math.max(4,...data.map(d=>Math.max(d.add,d.done)))
 const top=Math.ceil(max/4)*4,w=580,h=163,dx=w/(weeks-1)
 const draw=(key,color)=>{const pts=data.map((d,i)=>[i*dx,h-h*d[key]/top])
   const line=pts.map(([x,y],i)=>i===0?'M0 '+y:`C${x-dx*.55} ${pts[i-1][1]} ${x-dx*.45} ${y} ${x} ${y}`).join(' ')
   return `<defs><linearGradient id="${key}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${color}" stop-opacity=".18"/><stop offset="1" stop-color="${color}" stop-opacity=".005"/></linearGradient></defs>
   <path d="${line}V${h}H0Z" fill="url(#${key})"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.6" vector-effect="non-scaling-stroke"/>
   ${pts.map(([x,y])=>key==='done'
     ?`<path transform="translate(${x} ${y})" d="M0 -4.4L4.4 0 0 4.4 -4.4 0Z" fill="white" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`
     :`<circle cx="${x}" cy="${y}" r="3.6" fill="white" stroke="${color}" stroke-width="2"/>`).join('')}`}
 return `<section class="box trend">${title('预警变化趋势',`<select id="weeks" class="mini" aria-label="统计周期">${[4,8,12].map(n=>option(n,'近 '+n+' 周',weeks)).join('')}</select>`)}
 <div class="legend"><span><i></i>新增预警</span><span><i></i>解除预警</span></div>
 <div class="plot">${[0,1,2,3,4].map(i=>`<div class="gridline" style="top:${i*25}%"><small>${top*(4-i)/4}</small></div>`).join('')}
 <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${draw('add','var(--brand)')}${draw('done','var(--gold)')}</svg>
 ${data.map(({day,add,done},i)=>`<div class="tick" tabindex="0" style="left:${100*i/(weeks-1)}%;width:${85/weeks}%"><small>${day}</small><div><b>${day} 当周</b><br>新增预警　${add}<br>解除预警　${done}</div></div>`).join('')}</div></section>`
}
function donut(){
 const all=D.alerts.filter(x=>x.status!=='closed'),n=all.length
 let pos=0,circles='',legend=''
 for(const [i,color,txt] of [[3,'var(--risk-high)','高风险'],[2,'var(--risk-medium)','中风险'],[1,'var(--risk-low)','低风险']]){
  const c=all.filter(x=>x.level===i).length,p=n?100*c/n:0,gap=p===100?0:Math.min(1.1,p*.15)
  if(c)circles+=`<circle r="66" cx="82" cy="82" fill="none" stroke="${color}" stroke-width="19" pathLength="100" stroke-dasharray="${p-gap} ${100-p+gap}" stroke-dashoffset="${-pos}" transform="rotate(-90 82 82)"/>`
  pos+=p
  legend+=`<button data-act="risk" data-id="${i}" title="查看${txt}预警"><span><i style="background:${color}"></i>${lv[i]}预警</span><b>${c}</b><span>${+p.toFixed(1)}%</span></button>`
 }
 return `<section class="box distribution">${title('预警等级分布','<small>未解除</small>')}<div class="donut-area"><div class="ring"><svg viewBox="0 0 164 164">${n?circles:'<circle r="66" cx="82" cy="82" fill="none" stroke="#eee6e7" stroke-width="19"/>'}</svg><div><strong>${n}</strong>预警人数</div></div>
 <div class="keys">${legend}</div></div></section>`
}
function dashboard(){
 const admin=role==='admin',active=D.alerts.filter(a=>a.status!=='closed'),closed=countStatus('closed'),todoCount=countStatus('pending')
 const cards=[
  [admin?'在册学生':'帮扶学生',D.students.length,'UsersRound','campus',admin?('覆盖 '+D.classes.length+' 个班级'):'已分配给我','students'],
  ['未解除预警',active.length,'TriangleAlert','coral','红色预警 '+active.filter(a=>a.level===3).length+' 人','open'],
  ['帮扶中',countStatus('active'),'HandHeart','gold',admin?'待派发 '+todoCount+' 人':'待审批 '+countStatus('review')+' 人','active'],
  ['已解除预警',closed,'CircleCheckBig','green','解除率 '+(D.alerts.length?+(closed*100/D.alerts.length).toFixed(1):0)+'%','closed']
 ]
 if(admin&&current())cards.splice(1,0,['当前命中',D.currentHitIds.length,'ScanLine','campus','查看最新快照命中名单','hit'])
 const line=admin?(current()?`还有 <b>${todoCount}</b> 条预警待派发，<b>${countStatus('review')}</b> 份解除申请待审批`:'本学期共生成 '+D.alerts.length+' 条预警'):`本学期负责 ${D.alerts.length} 名学生，${countStatus('active')} 项任务正在进行`
 if(!admin&&todo==='pending')todo='active'
 return heading('学业概览',line,exportBtn()+scanBtn())+
 `<div class="stats ${cards.length===5?'stats-wide':''}">${cards.map(([label,num,icon,color,sub,to])=>`<button class="box stat ${color}" data-act="metric" data-id="${to}"><div><span>${label}</span><strong>${num}<em>人</em></strong><small>${sub}</small></div><div class="stat-icon">${ic(icon,23)}</div></button>`).join('')}</div>
 ${timingOverview()}<div class="charts">${trend()}${donut()}</div><section class="box worklist">${taskList()}</section>`
}
function taskList(){
 const admin=role==='admin'
 const opts=admin?['pending','review','active']:['active','review','closed']
 if(!current())opts.splice(0,opts.length,'closed')
 else if(admin&&todo==='closed')todo='pending'
 if(!opts.includes(todo))todo=opts[0]
 const tasks=D.alerts.filter(a=>a.status===todo)
 return `<div class="box-title"><div class="inline"><h2>${!current()?'处理记录':admin?'待办事项':'我的任务'}</h2><div class="tabs">${opts.map(t=>`<button data-act="todo" class="${t===todo?'selected':''}" data-id="${t}">${statusText[t]} <span>${countStatus(t)}</span></button>`).join('')}</div></div>${link('查看全部','metric',todo,true)}</div>`+alertTable(tasks.slice(0,5),'task')
}

function table(head,rows){
 return rows.length?`<div class="scroll"><table><thead><tr>${head.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(cols=>'<tr>'+cols.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`:empty()
}
function actFor(a,full=false){
 const arr=[]
 if(current()){
   if(role==='admin'){
     if(full&&['active','pending'].includes(a.status)&&a.level<3)arr.push(['升级预警','ArrowUp','escalate'])
     if(a.status==='pending')arr.push(['派发帮扶','Send','assign'])
     if(a.status==='review')arr.push(['审批','ClipboardCheck','review'])
   }
   if(role==='mentor'&&a.status==='active'){
     if(full&&a.records.length)arr.push(['评估并申请解除','FileCheck','evaluate'])
     arr.push(['添加记录','Plus','records'])
   }
   if(role==='student'&&['active','review'].includes(a.status))arr.push(['提交反馈','MessageSquare','feedback'])
 }
 if(full)return arr.map(([l,i,a1],idx)=>btn(l,i,a1,a.id,idx===arr.length-1?'primary':'')).join('')
 return `<div class="inline rowact">${link('详情','case',a.id)}${arr.length?link(arr[0][0],arr[0][2],a.id):''}</div>`
}
function alertTable(data,mode){
 const h=mode==='care'?['学生','预警等级','帮扶措施','帮扶人','当前进度','计划截止','状态','操作']:mode==='reviews'?['学生','预警等级','帮扶人','效果评分','申请时间','审批状态','操作']:mode==='task'?['学生','班级','预警等级','预警原因',todo==='pending'?'预警时间':'最近更新','操作']:['学生','预警等级','预警原因','帮扶人','预警时间','处理状态','操作']
 return table(h,data.map(a=>{
   const s=item(a.studentId),name=person(s,'case',a.id),risk=level(a.level),cause=`<span class="ellipsis" title="${esc(a.reason)}">${esc(a.reason)}</span>`,action=actFor(a)
   if(mode==='care'&&a.assignment)return [name,risk,esc(measure(a)),esc(mentor(a)),progress(a),`<span class="${a.status==='active'&&a.assignment.dueDate<schoolDay()?'danger-text':''}">${a.assignment.dueDate}</span> ${timingBadges(a)}`,status(a.status),action]
   if(mode==='reviews'){
     const e=a.evaluations.at(-1)
     return [name,risk,esc(mentor(a)),e.score+' 分',time(e.createdAt),decision(e),action]
   }
   if(mode==='task')return [name,esc(s.className),risk,cause,time(todo==='pending'?a.createdAt:a.updatedAt),action]
   return [name,risk,cause,esc(mentor(a)),time(a.createdAt),status(a.status),action]
 }))
}
const decision=e=>e.decision==='approve'?'<span class="tag closed">已通过</span>':e.decision==='reject'?'<span class="tag red">已驳回</span>':status('review')
function selectFilter(key,label,entries){
 return `<select aria-label="${label}" data-filter="${key}">${option('',label,filters[key])}${entries.map(([v,t])=>option(v,t,filters[key])).join('')}</select>`
}
function filtered(){
 const people=['students','snapshots'].includes(page)
 const rows=(people?D.students:D.alerts).filter(x=>{
   const a=people?D.alerts.find(y=>y.studentId===x.id):x
   const s=people?x:item(x.studentId)
   if(page==='care'&&role!=='student'&&!a.assignment||page==='reviews'&&!a.evaluations.length)return false
   if(filters.q&&!(s.name+s.studentNo+(a?.reason||'')+(a?mentor(a):'')).toLowerCase().includes(filters.q.trim().toLowerCase()))return false
   if(filters.classId&&s.classId!=filters.classId)return false
   if(filters.ids&&!filters.ids.includes(x.id))return false
   if(filters.hit&&!D.currentHitIds.includes(s.id))return false
   if(filters.timing&&!a?.timing?.includes(filters.timing))return false
   if(filters.level&&a?.level!=filters.level)return false
   if(filters.status){
     if(filters.status==='open')return a&&a.status!=='closed'
     if(filters.status==='normal')return !a
     if(filters.status==='reject')return a?.evaluations.at(-1)?.decision==='reject'
     return a?.status===filters.status
   }
   return true
 })
 return rows
}
const metricHead=['GPA','挂科数','学分完成率','出勤率']
const values=s=>s?[s.gpa.toFixed(2),s.failed+' 门',s.credits+'%',s.attendance+'%']:['—','—','—','—']
function studentTable(rows){
 const sn=page==='snapshots'
 return table(['学生',sn?'采集次数':'班级',...metricHead,sn?'采集时间':'预警状态','操作'],rows.map(s=>{
   const v=latest(s.id),a=D.alerts.find(a=>a.studentId===s.id)
   return [person(s),sn?(v?link(collectionLabel(v.version),'collection-history',s.id):'未采集'):esc(s.className),...values(v),sn?time(v?.createdAt):a?status(a.status):'<span class="muted">无预警</span>',`<div class="inline rowact">${(sn?link('采集历史','collection-history',s.id):link('档案','profile',s.id))}${sn&&current()&&role==='admin'?link('录入','snap',s.id):a?link('预警详情','case',a.id):''}</div>`]
 }))
}
function listPage(){
 const mentorRole=role==='mentor',student=role==='student'
 const config={
 alerts:['预警管理','按学期查看预警原因、风险等级和处理进度',scanBtn()],
 care:[student?'我的帮扶':mentorRole?'帮扶任务':'帮扶跟踪',student?'查看老师的安排与记录，及时反馈学习情况':'查看帮扶计划、跟踪记录和学生反馈',''],
 reviews:[mentorRole?'解除申请':'解除审批',mentorRole?'查看已提交的效果评估与审批结果':'核对最新学业指标与执行记录，审核解除申请',''],
 students:['学生档案','按班级查看学生最新学业指标和预警状态',''],
 snapshots:['指标快照',student?'查看本学期历次采集的学业指标':'查看和录入学生本学期的学业指标',role==='admin'&&current()?btn('批量导入','FileText','import')+btn('录入快照','Plus','snap','','primary'):'']
 }
 const [h,p,b]=config[page]
 if(student)return heading(h,p)+(page==='snapshots'?collectionHint(true):'')+(page==='care'?(D.alerts.length?`<section class="box standalone">${caseBody(focusCase())+(D.alerts.length>1?'<h3>全部预警轮次</h3>'+table(['轮次','时间','状态','操作'],D.alerts.slice().sort((x,y)=>y.cycle-x.cycle).map(a=>[a.cycle,time(a.createdAt),status(a.status),link('详情','case',a.id)])):'')}</section>`:empty('本学期暂无帮扶任务')):`<section class="box standalone">${historyBody(D.me.id)}</section>`)
 const states=page==='reviews'?[['review','待审批'],['closed','已通过'],['reject','已驳回']]:[['open','未解除'],...Object.entries(statusText).filter(x=>page!=='care'||x[0]!=='pending'),...(['snapshots','students'].includes(page)?[['normal','无预警']]:[])]
 return heading(h,p,exportBtn()+b)+(page==='snapshots'?collectionHint(false):'')+`<div class="box list"><div class="filters"><div class="input-icon">${ic('Search',17)}<input type="search" id="query" aria-label="搜索" placeholder="搜索姓名、学号或预警原因" value="${esc(filters.q)}"></div>
 ${selectFilter('classId','全部班级',D.classes.map(c=>[c.id,c.name]))}${selectFilter('level','全部等级',lv.slice(1).map((l,i)=>[i+1,l+'预警']))}${selectFilter('status','全部状态',states)}
 ${page==='care'&&current()?selectFilter('timing','全部时效',Object.entries(timingNames)):''}${filters.hit?'<span class="tag pending">当前规则命中</span>':''}${filters.ids?'<span class="tag pending">报表关联工单</span>':''}
 ${btn('重置','RotateCw','reset','','plain')}</div><div id="grid">${grid()}</div></div>`
}
function grid(){
 const rows=filtered(),max=Math.max(1,Math.ceil(rows.length/10))
 pageNo=Math.min(pageNo,max)
 const slice=rows.slice((pageNo-1)*10,pageNo*10)
 return (['students','snapshots'].includes(page)?studentTable(slice):alertTable(slice,page))+
 `<div class="paging"><span>共 ${rows.length} 条记录</span><div class="inline">${pageNo>1?iconbtn('ChevronLeft','上一页','pg',pageNo-1):''}
 ${Array.from({length:max},(_,i)=>i+1).filter(i=>Math.abs(i-pageNo)<3||i===max||i===1).map(n=>btn(n,'','pg',n,n===pageNo?'chosen':'')).join('')}${pageNo<max?iconbtn('ChevronRight','下一页','pg',pageNo+1):''}</div></div>`
}
const numbers=v=>`<div class="numbers">${values(v).map((t,i)=>`<div><small>${metricHead[i]}</small><b>${t}</b></div>`).join('')}</div>`
function studentHome(){
 const s=D.me,v=latest(s.id),a=focusCase()
 return heading(esc(s.name)+'，你好',esc(item(s.id)?.className)+'　'+esc(item(s.id)?.studentNo),btn('个人学业时间轴','Activity','timeline',s.id,'primary')+btn('查看采集历史','History','go','snapshots'))+
 `<section class="box student-numbers">${title('本学期学业指标',`<small>最近采集　${time(v?.createdAt)}</small>`)}${numbers(v)}</section>`+
 (a?`<div class="student-layout"><section class="box standalone">${caseBody(a,true)}</section><section class="box standalone">${title('近期消息',link('全部','go','notices',true))}${noticeItems(D.notices.slice(0,4))}</section></div>`:`<section class="box">${empty('本学期暂无预警，请保持良好学习习惯。')}</section>`)
}
const conditionsText=r=>r.conditions.map(c=>metrics[c.metric]+' '+c.op+' '+c.value+units[c.metric]).join(r.mode==='all'?' 且 ':' 或 ')
function rulePage(){
 const can=current()
 return heading('预警规则',can?'检测时采用已启用的规则，同一学生命中多条时取最高等级':'以下为现行规则，历史定级结果保留在预警单中',btn('规则回测','ChartColumn','backtest')+scanBtn()+(can?btn('新增规则','Plus','rule'):''))
 +`<section class="box">${title('规则配置',`<small>已启用 ${D.rules.filter(r=>r.enabled).length} / ${D.rules.length} 条</small>`)}
 ${table(['规则名称','预警等级','组合逻辑','触发条件','启用状态','操作'],D.rules.map(r=>[`<b>${esc(r.name)}</b>`,level(r.level),r.mode==='all'?'满足全部':'满足任一',`<div class="wrap">${esc(conditionsText(r))}</div>`,`<button type="button" class="switch ${r.enabled?'on':''}" data-act="toggle" data-id="${r.id}" role="switch" aria-label="启停${esc(r.name)}" aria-checked="${r.enabled}" ${can?'':'disabled'}><i></i></button>`,can?link('编辑','rule',r.id):'—']))}</section>
 <section class="box below">${title('检测历史',link('全部批次','scans','',true))}${scanTable(D.scans.slice(0,4))}</section>`
}
const scanTable=rows=>table(['批次','检测时间','检测人数','新增预警','升级预警'],rows.map(x=>['#'+String(x.id).padStart(4,'0'),time(x.createdAt),x.total,x.created,x.upgraded]))
function noticeItems(items){
 return items.length?items.map(n=>`<button class="notice ${n.read?'':'unread'}" data-act="notice" data-id="${n.id}"><span>${ic(n.read?'Mail':'BellRing',18)}</span><div><b>${esc(n.title)}</b><p>${esc(n.content)}</p><small>${time(n.createdAt)}</small></div>${ic('ChevronRight',16)}</button>`).join(''):empty('暂无消息')
}
function notices(){
 const unread=D.notices.filter(n=>!n.read)
 return heading('消息通知',unread.length+' 条未读消息',unread.length?btn('全部标为已读','CheckCheck','read'):'')+`<section class="box">${title('站内消息',`<div class="tabs">${btn('全部',null,'inbox',0,filters.unread?'':'selected')}${btn('未读',null,'inbox',1,filters.unread?'selected':'')}</div>`)}${noticeItems(filters.unread?unread:D.notices)}</section>`
}
function account(){
 return heading('账号设置','查看当前身份并管理登录密码')+`<section class="box account">${avatar(D.me)}<div><h2>${esc(D.me.name)}</h2><p>${roles[role]}　${esc(D.me.username)}</p></div><div class="actions">${btn('修改密码','LockKeyhole','password')}${btn('退出登录','LogOut','logout')}</div></section>`
}
function popup(name,body,wide=false,foot=''){
 modal.className=wide?'lg':''
 modal.innerHTML=`<div class="dialog-title"><h2>${name}</h2>${iconbtn('X','关闭','close')}</div><div class="dialog-content">${body}</div>${foot}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function profileHead(s){
 return `<div class="profile-head">${avatar(s)}<div><h2>${esc(s.name)}</h2><p>${esc(s.studentNo)}　 ${esc(s.className)}</p></div></div>`
}
function historyBody(id){
 const vs=D.snapshots.filter(s=>s.studentId===id),cases=D.alerts.filter(x=>x.studentId===id).sort((x,y)=>y.cycle-x.cycle)
 const own=current()&&role==='student'&&D.me.id===id;
 return profileHead(item(id))+'<div class="academic-actions">'+btn('个人学业时间轴','Activity','timeline',id)+'</div>'+numbers(vs[0])+`<h3>采集历史</h3>`+table(['采集次数',...metricHead,'采集时间',...(own?['操作']:[])],
   vs.map((v,i)=>[collectionLabel(v.version)+(i===0?' <span class="tag closed">最新</span>':''),
   ...values(v),time(v.createdAt),...(own?[link('提出异议','dispute-open',v.id)]:[])]))+
 (cases.length?'<h3>本学期预警轮次</h3>'+table(['轮次','等级','状态','查看'],cases.map(a=>[a.cycle,level(a.level),status(a.status),link('预警详情','case',a.id)])):'')
}
function evidence(a){
 if(!a.matches?.length)return ''
 const rows=a.matches.map(m=>{
  const r=m.rule, snap=get(D.snapshots,m.snapshotId)
  const measured=[...new Set(r.conditions.map(t=>t.metric))].map(k=>metrics[k]+' '+m.scores[k]+units[k]).join('，')
  return '<div class="logentry"><div class="inline split"><b>'+esc(r.name)+'</b>'+level(r.level)+'</div><p>判断条件　'+esc(conditionsText(r))+'</p><p>当时实测　'+esc(measured)+'</p><small>检测批次 #'+m.scanId+'　定级依据：'+collectionLabel(snap?.version)+'　'+time(m.createdAt)+'</small></div>'
 })
 return '<details class="proof"><summary>查看历次检测依据（'+rows.length+' 项命中）</summary>'+rows.join('')+'</details>'
}
function caseBody(a,compact=false){
 const s=item(a.studentId),d=a.assignment,v=latest(s.id),original=get(D.snapshots,a.snapshotId)
 const full=actFor(a,true)
 const logs=[...a.records.map(r=>({...r,head:'跟踪记录',sub:'进度 '+r.progress+'%'})),...a.feedback.map(r=>({...r,head:'学生反馈',sub:'满意度 '+r.rating+' / 5'}))].sort((a,b)=>b.createdAt.localeCompare(a.createdAt))
 return `<div class="inline split">${compact?'<h2>我的预警与帮扶</h2>':profileHead(s)}<div class="inline">${level(a.level)}${status(a.status)}</div></div>
 <div class="alert-reason">${ic('CircleAlert',17)}<div>${esc(a.reason)}<small>${time(a.createdAt)}　预警单 #${a.id} · 第 ${a.cycle} 轮</small></div></div>
 ${compact?'':`<div class="inline split"><h3>最新指标</h3>${link('采集历史','collection-history',s.id,true)}</div>${numbers(v)}${v&&original&&v.id!==original.id?`<small>定级依据：${collectionLabel(original.version)}　GPA ${original.gpa.toFixed(2)}，挂科 ${original.failed} 门，学分完成率 ${original.credits}%，出勤率 ${original.attendance}%</small>`:''}`}
 ${d?`<h3>帮扶计划</h3><div class="boxlet"><div class="inline split"><b>${esc(measure(a))}</b>${progress(a)}</div><p>${esc(d.plan)}</p><small>帮扶人　${esc(mentor(a))}　　 截止日期　${d.dueDate}　${timingBadges(a)}</small></div>`:''}
 ${stageGoals(a)}
 ${full||role==='admin'&&current()&&a.status==='active'?`<div class="actions case-actions">${role==='admin'&&current()&&a.status==='active'?btn('催办提醒','Bell','remind',a.id):''}${full}</div>`:''}
 ${a.evaluations.length?'<h3>效果评估与解除审批</h3>'+a.evaluations.slice().reverse().map(e=>`<div class="boxlet"><div class="inline split"><b>效果评分　${e.score} 分</b>${decision(e)}</div><p>${esc(e.summary)}</p><small>${time(e.createdAt)}</small>${e.comment?`<p>${esc(e.reviewerName)}　${esc(e.comment)}</p><small>${time(e.reviewedAt)}</small>`:''}</div>`).join(''):''}
 ${d?`<h3>跟踪与反馈</h3>${logs.length?logs.slice(0,compact?2:logs.length).map(r=>`<div class="logentry"><b>${r.head}</b>　${r.sub}<p>${esc(r.content)}</p><small>${time(r.createdAt)}</small></div>`).join(''):'<p>还没有跟踪记录。</p>'}`:''}
 ${compact?link('查看全部记录','go','care',true):`${evidence(a)}<h3>流转历史</h3><div class="timeline">${a.events.slice().reverse().map(e=>`<div><b>${esc(e.action)}</b>　${esc(e.actorName)}<small>${time(e.createdAt)}</small><p>${esc(e.detail)}</p></div>`).join('')}</div>`}`
}

const field=(label,name,options='')=>`<label>${label}<input name="${name}" ${options} required></label>`
const area=(label,name,help)=>`<label>${label}<textarea name="${name}" rows="4" required maxlength="500" placeholder="${help}"></textarea></label>`
const select=(label,name,entries,value)=>`<label>${label}<select name="${name}" required>${entries.map(([v,t])=>option(v,t,value)).join('')}</select></label>`
const pair=(s,t)=>'<div class="pair">'+s+t+'</div>'
const num=(label,name,v,min,max,step=1)=>field(label,name,`type="number" step="${step}" min="${min}" max="${max}" value="${v??''}"`)
function form(name,key,id,body,submit){
 popup(name,`<form data-form="${key}" data-id="${id||''}">${body}<div class="problem" role="alert"></div><div class="formfoot">${btn('取消',null,'close')}<button class="btn primary">${submit}</button></div></form>`)
}
function actionForm(act,id){
 const a=get(D.alerts,id),s=item(a.studentId)
 const brief=`<div class="brief"><div class="inline split">${person(s,'case',a.id)}${level(a.level)}</div><p>${esc(a.reason)}</p></div>`
 switch(act){
 case 'assign':return form('派发帮扶','assign',id,brief+pair(select('帮扶人','mentorId',[['','选择帮扶人'],...D.mentors.map(m=>[m.id,m.name+' · '+m.title])]),select('帮扶措施','measureId',D.measures.map(m=>[m.id,m.name])))+field('计划截止日期','dueDate',`type="date" min="${schoolDay()}" value="${schoolDay(21)}"`)+area('帮扶计划','plan','说明目标、执行方式与跟进频率'),'确认派发')
 case 'escalate':return form('升级预警','escalate',id,brief+`<p>确认后将升级为${lv[a.level+1]}预警，当前学期内不可降级。</p>`+area('升级原因','reason','说明需要提高风险等级的依据'),'确认升级')
 case 'records':return form('添加帮扶记录','records',id,brief+`<div><b>${esc(measure(a))}</b><p>${esc(a.assignment.plan)}</p></div>`+num('当前进度（%）','progress',a.records.at(-1)?.progress??0,0,100)+area('跟踪内容','content','本次完成的任务、遇到的问题与下次安排'),'保存记录')
 case 'feedback':return form('提交学习反馈','feedback',id,`<div class="brief"><b>${esc(measure(a))}　${esc(mentor(a))}</b><p>${esc(a.records.at(-1)?.content||a.assignment.plan)}</p></div>`+select('本次帮扶满意度','rating',[[5,'5 分　非常满意'],[4,'4 分　满意'],[3,'3 分　一般'],[2,'2 分　不满意'],[1,'1 分　很不满意']])+area('反馈内容','content','分享你的学习进展和仍需帮助的地方'),'提交反馈')
 case 'evaluate':return form('效果评估与解除申请','evaluate',id,brief+`<div><b>最近一次跟踪</b><p>${esc(a.records.at(-1)?.content)}</p></div>`+num('效果评分（0–100 分）','score','',0,100)+area('评估结论与解除依据','summary','说明目标达成情况、改善证据以及后续安排'),'提交解除申请')
 case 'review':{
   const e=a.evaluations.at(-1),v=get(D.snapshots,a.snapshotId),now=latest(a.studentId)
   return form('解除预警审批','review',id,brief+
     `<div><b>学业指标对比</b>${table(['采集记录',...metricHead],[['定级时 · '+collectionLabel(v?.version),...values(v)],['最新 · '+collectionLabel(now?.version),...values(now)]])}</div>
     <div class="boxlet"><b>${esc(mentor(a))} 的评估　${e.score} 分</b><p>${esc(e.summary)}</p>${link('查看完整记录','case',a.id,true)}</div>`+
     stageGoals(a)+select('审批决定','decision',[['','请选择审批决定'],['approve','同意解除，归档本轮预警'],['reject','驳回申请，继续帮扶']])+area('审批意见','comment','说明决定的依据与后续建议'),'确认审批')
 }
 }
}
function ruleRow(c={metric:'failed',op:'>=',value:1}){
 return `<div class="condition"><select aria-label="指标" name="metric">${Object.entries(metrics).map(([m,l])=>option(m,l+(units[m]==='%'?' (%)':''),c.metric)).join('')}</select><select name="op" aria-label="比较方式">${['<','<=','=','>=','>'].map(o=>option(o,o,c.op)).join('')}</select><input name="threshold" type="number" aria-label="阈值" required min="0" max="${({failed:50,gpa:4})[c.metric]||100}" value="${c.value}" step="${c.metric==='failed'?1:.01}">${iconbtn('Trash2','删除条件','removeCondition')}</div>`
}
function ruleForm(id){
 const r=get(D.rules,id)||{name:'',level:1,enabled:true,mode:'all',conditions:[undefined]}
 form(id?'编辑预警规则':'新增预警规则','rules',id,
 field('规则名称','name',`maxlength="60" value="${esc(r.name)}" placeholder="例如，绩点偏低且出勤不足"`)+
 pair(select('预警等级','level',lv.slice(1).map((t,i)=>[i+1,t+'预警']),r.level),select('组合逻辑','mode',[['all','满足全部条件（且）'],['any','满足任一条件（或）']],r.mode))+
 `<div><div class="inline split"><b>触发条件</b>${link('＋ 添加条件','addCondition')}</div><div id="conditions">${r.conditions.map(ruleRow).join('')}</div><small>最多 8 项。GPA 取 0–4，百分比按 0–100 录入。</small></div><label class="check"><input type="checkbox" name="enabled" ${r.enabled?'checked':''}>启用规则，参与下次检测</label>`,'保存规则')
}
function snapForm(id){
 const s=item(id)||D.students[0],v=latest(s.id)
 form('录入指标快照','snapshots',s.id,select('选择学生','studentId',D.students.map(t=>[t.id,t.name+'　'+t.studentNo+'　'+t.className]),s.id)+
 `<p>${v?'已填入'+collectionLabel(v.version)+'的数据，保存后将记录为'+collectionLabel(v.version+1)+'。':'尚无采集记录，保存后将记录为第1次采集。'}</p>`+
 pair(num('平均绩点（GPA）','gpa',v?.gpa,0,4,.01),num('挂科数（门）','failed',v?.failed,0,50))+
 pair(num('学分完成率（%）','credits',v?.credits,0,100,.01),num('出勤率（%）','attendance',v?.attendance,0,100,.01))+
 '<small>快照仅允许追加，保存后可在预警管理中运行检测。</small>','保存快照')
}
function exportCSV(){
 const rows=page==='home'?D.alerts:filtered()
 const people=['students','snapshots'].includes(page)
 const h=people?['姓名','学号','班级','最新版本',...metricHead,'采集时间']:['预警单号','学生','学号','班级','等级','原因','状态','预警时间','帮扶人','措施','进度','截止日期','效果分','审批意见','解除时间']
 const csv=[h,...rows.map(r=>{
   if(people){const v=latest(r.id);return [r.name,r.studentNo,r.className,v?.version,...values(v),v?.createdAt]}
   const s=item(r.studentId)
   return [r.id,s.name,s.studentNo,s.className,lv[r.level],r.reason,statusText[r.status],r.createdAt,mentor(r),measure(r),r.records.at(-1)?.progress,r.assignment?.dueDate,r.evaluations.at(-1)?.score,r.evaluations.at(-1)?.comment,r.closedAt]
 })].map(row=>row.map(v=>'"'+String(v??'').replace(/^([=+@\-\t\r])/,"'$1").replaceAll('"','""')+'"').join(',')).join('\r\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}))
 a.download=get(D.terms,D.termId).name+'-'+(page==='home'?'预警汇总':document.title.split(' ')[0])+'.csv'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 toast('已导出 '+rows.length+' 条记录')
}
async function submit(formEl){
 if(pending)return
 const key=formEl.dataset.form,id=Number(formEl.dataset.id)
 const data=Object.fromEntries(new FormData(formEl))
 if(['rules/backtest','disputes/open','disputes/resolve'].includes(key)){
   const send=formEl.querySelector('button:not([type="button"])');
   pending=true;send.disabled=true;
   try{await submitCourseTool(key,data,id)}finally{pending=false;send.disabled=false}
   return
 }
 const problem=formEl.querySelector('.problem')
 problem.textContent=''
 if(key==='login')data.username=data.username.trim()
 else if(key==='import-preview'){importDraft=data.csv;importReview(await call('snapshots/import',{termId:D.termId,csv:data.csv}));return}
 else if(key==='password'){
   if(data.newPassword!==data.confirm)throw Error('两次输入的新密码不一致')
   delete data.confirm
 }else if(key==='rules'){
   if(id)data.id=id
   data.enabled=formEl.elements.enabled.checked
   data.conditions=$$('.condition').map(row=>({metric:row.children[0].value,op:row.children[1].value,value:row.children[2].valueAsNumber}))
   delete data.metric;delete data.op;delete data.threshold
 }else if(key==='snapshots'||key==='scan')data.termId=D.termId
 else data.alertId=id
 if(key==='care/goal'&&data.goalId){data.goalId=Number(data.goalId);data.done=data.done==='true'}
 if(key==='review')data.evaluationId=get(D.alerts,id).evaluations.at(-1).id
 for(const k of ['level','studentId','mentorId','measureId','progress','score','rating',...Object.keys(metrics)])if(k in data)data[k]=Number(data[k])
 const send=formEl.querySelector('button:not([type="button"])')
 pending=true;send.disabled=true
 try{
   const res=await call(key,data)
   modal.close()
   if(key==='login'){await reload(null);window.scrollTo(0,0);return}
   await reload()
   if(key==='scan'){
     popup('检测完成',`<div class="result">${ic('CircleCheckBig',42)}<h2>已检测 ${res.total} 名学生</h2><p>新增 ${res.created-res.reopened} 条，复发 ${res.reopened} 条，升级 ${res.upgraded} 条，缺少采集记录 ${res.missing} 人。</p>${btn('查看预警','ArrowRight','go','alerts','primary')}</div>`)
   }else{
     toast(({rules:'规则已保存',snapshots:'已保存'+collectionLabel(res.version),assign:'帮扶计划已派发',escalate:'预警已升级',records:'已保存跟踪记录',feedback:'已提交反馈',evaluate:'已提交解除申请',review:'审批已完成','care/remind':'催办提醒已发送','care/goal':'阶段目标已更新',password:'已更新登录密码'})[key]||'已保存')
     if(['records','feedback','evaluate','escalate','assign','review','care/remind','care/goal'].includes(key))openCase(id)
   }
 }finally{send.disabled=false;pending=false}
}
function openCase(id){popup('预警详情',caseBody(get(D.alerts,id)),true)}
function goStatus(id){
 if(id==='students')return navigate('students')
 if(id==='hit')return navigate('snapshots',{hit:true})
 if(role==='mentor')return navigate('care',{status:id})
 navigate(id==='review'?'reviews':id==='active'?'care':'alerts',{status:id})
}
async function clickAction(b){
 const k=b.dataset.act,raw=b.dataset.id,id=Number(raw)
 switch(k){
  case 'eye':{const el=$('input[name=password]');el.type=el.type==='password'?'text':'password';b.innerHTML=ic(el.type==='text'?'EyeOff':'Eye');break}
  case 'demo':{
    $('input[name=username]').value=raw
    $('input[name=password]').value='Campus@2026'
    $('form').requestSubmit();break
  }
  case 'logout':await call('logout',{});login();break
  case 'password':form('修改登录密码','password',null,field('当前密码','oldPassword','type="password" autocomplete="current-password" maxlength="64"')+field('新密码','newPassword','type="password" placeholder="8–64 位" autocomplete="new-password" minlength="8" maxlength="64"')+field('再次输入新密码','confirm','type="password" autocomplete="new-password" minlength="8" maxlength="64"')+'<small>保存后，其他设备上的会话将退出。</small>','更新密码');break
  case 'profilemenu':$('.popover').hidden=!$('.popover').hidden;break
  case 'navtoggle':if(innerWidth<=900)$('.shell').classList.toggle('open');else document.body.classList.toggle('compact');break
  case 'go':navigate(raw,raw==='reviews'&&role==='admin'&&current()?{status:'review'}:{});break
  case 'current':filters={};pageNo=1;todo=role==='mentor'?'active':'pending';await reload(null);break
  case 'metric':goStatus(raw);break
  case 'risk':navigate(role==='admin'?'alerts':'care',{level:id,status:'open'});break
  case 'todo':todo=raw;$('.worklist').innerHTML=taskList();break
  case 'reset':filters={};pageNo=1;content();break
  case 'pg':pageNo=id;$('#grid').innerHTML=grid();window.scrollTo(0,0);break
  case 'profile':popup('学生档案',historyBody(id)+(role==='admin'&&current()?'<div class="actions case-actions">'+btn('录入快照','Plus','snap',id,'primary')+'</div>':''),true);break
  case 'backtest':ruleBacktest();break
  case 'backtest-view':backtestResults(lastBacktest,raw);break
  case 'timeline':showTimeline(id);break
  case 'timeline-metric':timelineMetric=raw;showTimeline(timelineStudent);break
  case 'timeline-point':showTimelinePoint(id);break
  case 'timeline-events':showTimelineEventGroup(id);break
  case 'dispute-open':ownDisputeForm(id);break
  case 'dispute-filter':filters.dispute=raw;content();break
  case 'dispute-details':disputeDetails(id);break
  case 'dispute-review':await openDisputeReview(id);break
  case 'collection-history':popup('采集历史',historyBody(id),true);break
  case 'case':openCase(id);break
  case 'close':modal.close();break
  case 'rule':ruleForm(id);break
  case 'addCondition':if($$('.condition').length>=8){$('.problem').textContent='最多可添加 8 个条件';return}$('#conditions').insertAdjacentHTML('beforeend',ruleRow());break
  case 'removeCondition':if($$('.condition').length>1){b.closest('.condition').remove();$('.problem').textContent=''}else $('.problem').textContent='至少保留一个条件';break
  case 'toggle':await call('rules/toggle',{id,enabled:!get(D.rules,id).enabled});await reload();toast('规则状态已更新');break
  case 'snap':snapForm(id);break
  case 'scan':await openScanPreview();break
  case 'import':openImport();break
  case 'import-edit':openImport(importDraft);break
  case 'import-template':downloadTable('学业指标导入模板',[['学号','GPA','挂科数','学分完成率','出勤率'],[D.students[0]?.studentNo||'示例学号','3.10','0','90','95']]);break
  case 'import-commit':{
    pending=true;b.disabled=true
    try{
      const result=await call('snapshots/import',{termId:D.termId,csv:importDraft,token:raw})
      modal.close();await reload();toast('已写入 '+(result.added+result.changed)+' 份快照，无变化 '+result.unchanged+' 人')
    }finally{pending=false;b.disabled=false}
    break
  }
  case 'timing':navigate('care',{timing:raw});break
  case 'remind':form('发送催办提醒','care/remind',id,area('提醒内容','message','填写跟进要求，最多 300 字'),'发送提醒');break
  case 'goal-add':openGoalForm(id);break
  case 'goal-toggle':{const [a,g]=raw.split('-').map(Number);openGoalForm(a,g);break}
  case 'report-drill':{
    const [mode,key,metric]=raw.split('/')
    if(!reportMetrics.includes(metric))return
    const row=get(mode==='class'?reportState.classes:reportState.terms,key)
    if(mode==='term'&&Number(key)!==D.termId)await reload(Number(key))
    navigate('alerts',{ids:row[metric]});break
  }
  case 'report-export':
    if(reportState)downloadTable('帮扶成效报表',[reportColumns,...reportLines(reportState.classes,'class',false),...reportLines(reportState.terms,'term',false)])
    break
  case 'scans':popup('检测历史',scanTable(D.scans),true);break
  case 'assign':case 'escalate':case 'feedback':case 'review':case 'records':case 'evaluate':actionForm(k,id);break
  case 'export':exportCSV();break
  case 'inbox':filters.unread=id;content();break
  case 'notice':{const n=get(D.notices,id);if(!n.read){await call('read',{id});await reload()}openCase(n.alertId);break}
  case 'read':await call('read',{termId:D.termId});await reload();toast('消息已标为已读');break
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if($('.popover')&&!e.target.closest('.me'))$('.popover').hidden=true
 if(b&&!pending)clickAction(b).catch(err=>toast(err.message,true))
})
document.addEventListener('change',e=>{
 const el=e.target
 if(el.name==='backtestRule')$('#trial-thresholds').innerHTML=trialInputs(get(D.rules,el.value))
 if(['sourceSnapshot','disputeMetric'].includes(el.name))syncDisputeFields()
 if(el.id==='import-file'&&el.files[0]){
   const file=el.files[0],field=modal.querySelector('[name=csv]')
   if(file.size>96000){toast('CSV 文件过大',true);return}
   file.text().then(value=>{if(field.isConnected){field.value=value;field.focus()}}).catch(()=>toast('读取 CSV 失败',true))
 }
 if(el.id==='term'){filters={};pageNo=1;todo=role==='mentor'?'active':'pending';reload(el.value).catch(err=>toast(err.message,true))}
 if(el.id==='weeks'){weeks=Number(el.value);$('.trend').outerHTML=trend()}
 if(el.dataset.filter){filters[el.dataset.filter]=el.value;pageNo=1;$('#grid').innerHTML=grid()}
 if(el.name==='studentId')snapForm(Number(el.value))
 if(el.name==='metric'){
   const n=el.closest('.condition').querySelector('input')
   n.max=({gpa:4,failed:50})[el.value]||100
   n.step=el.value==='failed'?1:.01
   n.value=''
 }
})
document.addEventListener('input',e=>{
 if(e.target.id==='query'){filters.q=e.target.value;pageNo=1;$('#grid').innerHTML=grid()}
})
document.addEventListener('submit',e=>{
 e.preventDefault()
 submit(e.target).catch(err=>{const f=e.target.querySelector('.problem');if(f?.isConnected)f.textContent=err.message;else toast(err.message,true)})
})
modal.addEventListener('cancel',e=>{if(pending)e.preventDefault()})
modal.addEventListener('click',e=>{if(e.target===modal&&!pending&&!modal.querySelector('form'))modal.close()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('.shell')?.classList.remove('open');if($('.popover'))$('.popover').hidden=true}})
reload(null).catch(err=>{login();toast('连接失败，请检查服务是否已启动',true)})

