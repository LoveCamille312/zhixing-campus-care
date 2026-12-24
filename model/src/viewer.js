'use strict'
// 本地模型元数据与 SVG 同源于 db/schema.sql。所有交互均在浏览器内完成。
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const {tables,relations,themes,figures}=window.campusModel
const space=$('#space'), paper=$('#paper'), info=$('#info'), aside=$('aside')
const small=()=>window.innerWidth<=900
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let mode='CDM',partial=false,focusKey='',scale=1,x=0,y=0,w=1,h=1,drag=null
const middle=()=>[space.clientWidth/2,space.clientHeight/2]
const fitScale=()=>Math.max(.035,Math.min((space.clientWidth-32)/w,(space.clientHeight-24)/h))
function paint(){
  x=Math.min(space.clientWidth-50,Math.max(50-w*scale,x))
  y=Math.min(space.clientHeight-50,Math.max(50-h*scale,y))
  paper.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'
  $('#zoom').value=Math.round(scale*100)+'%'
}
function zoom(target,point=middle()){
  const [px,py]=point
  target=Math.max(fitScale()*.70,Math.min(target,3))
  x=px-(px-x)*target/scale
  y=py-(py-y)*target/scale
  scale=target
  paint()
}
function fit(){
  scale=fitScale()
  const [mx,my]=middle()
  x=mx-w*scale/2
  y=my-h*scale/2
  paint()
}
function buildList(){
  const term=$('#query').value.trim().toLowerCase()
  let html=''
  for(const [group,[title,color]] of Object.entries(themes)){
    const items=Object.values(tables).filter(t=>t.theme===group)
      .filter(t=>[t.label,t.code,...Object.values(t.cols).flatMap(c=>[c.code,c.desc])].some(v=>v.toLowerCase().includes(term)))
    if(!items.length)continue
    html+='<div class="grouphead" style="--group:'+color+'"><i></i>'+title+'</div>'
    for(const t of items)html+='<button class="entry'+(t.code===focusKey?' selected':'')+'" data-target="'+t.code+'">'+t.label+'<small>'+t.code+'</small></button>'
  }
  $('#list').innerHTML=html||'<p class="empty">未找到匹配的实体或字段。</p>'
}
function panel(key){
  const t=tables[key]
  const row=c=>'<div class="row"><div class="field"><code>'+c.code+'</code>　'+esc(c.desc)+'<small>'+esc(c.type)+'　'+(c.null?'可空':'非空')+'</small></div><span>'+c.keys.join(' ')+'</span></div>'
  const keyline=(label,value)=>'<div class="key">'+label+'<code>'+esc(value)+'</code></div>'
  const kitems=[keyline('主键',t.pk.join(', ')),...Object.entries(t.uk).map(([n,cols])=>keyline('唯一约束',n+' ('+cols.join(', ')+')')),
    ...Object.entries(t.idx).map(([n,cols])=>keyline('普通索引',n+' ('+cols.join(', ')+')')),...t.checks.map(c=>keyline('检查条件',c))]
  const links=Object.values(relations).filter(r=>r.parent===key||r.child===key).map(r=>{
    const other=r.parent===key?r.child:r.parent
    return '<button class="relation" data-target="'+other+'"><span><strong>'+tables[r.parent].label+'　1 → '+(r.one?'0..1':'0..N')+'　'+tables[r.child].label+'</strong>'+
      '<code>'+r.name+'</code><code>'+r.child+'.'+r.local.join(', ')+' → '+r.parent+'.'+r.remote.join(', ')+'</code></span><span>›</span></button>'
  })
  info.innerHTML='<div class="panel-title"><div><h2>'+t.label+'</h2><code>'+t.code+'</code></div><button class="close" aria-label="关闭详情">×</button></div><p>'+t.meaning+'</p>'+
    '<section><h3>字段与类型</h3>'+Object.values(t.cols).map(row).join('')+'</section>'+
    '<section><h3>关联实体　'+links.length+'</h3>'+links.join('')+'</section>'+
    '<section><h3>约束与索引</h3>'+kitems.join('')+'</section>'
  info.scrollTop=0
  $('.close').onclick=()=>select('')
}
function select(key){
  if(key&&!$('#entity-'+key)){
    partial=false
    load(mode)
  }
  focusKey=key
  if(small())aside.classList.add('closed')
  info.hidden=!key
  $('main').classList.toggle('has-detail',!!key)
  if(key)panel(key)
  const selected=new Set([key])
  $$('g[data-from]').forEach(g=>{
    const related=[g.dataset.from,g.dataset.to].includes(key)
    g.classList.toggle('selected-link',related)
    g.classList.toggle('passive',!!key&&!related)
    if(related){selected.add(g.dataset.from);selected.add(g.dataset.to)}
  })
  $$('g[data-key]').forEach(g=>{
    g.classList.toggle('active',key===g.dataset.key)
    g.classList.toggle('passive',!!key&&!selected.has(g.dataset.key))
  })
  $$('.entry').forEach(b=>b.classList.toggle('selected',b.dataset.target===key))
  if(!key){fit();return}
  const rect=$('#entity-'+key).getBBox()
  const [mx,my]=middle()
  scale=Math.max(fitScale(),Math.min(1.4,space.clientWidth/(rect.width*1.85),space.clientHeight/(rect.height*1.6)))
  x=mx-(rect.x+rect.width/2)*scale
  y=my-(rect.y+rect.height/2)*scale
  paint()
}
function load(next){
  mode=next
  if(mode==='CDM')partial=false
  const name=mode+(partial?'_detail':'')
  paper.innerHTML=figures[name]
  const svg=paper.firstElementChild
  w=Number(svg.getAttribute('width'));h=Number(svg.getAttribute('height'))
  $$('g[data-key]').forEach(g=>{
    g.setAttribute('tabindex','0')
    g.setAttribute('role','button')
    g.setAttribute('aria-label',tables[g.dataset.key].label)
    g.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();select(g.dataset.key)}
    })
  })
  $$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===mode)))
  $('#detail').setAttribute('aria-pressed',String(partial))
  $('#detail').textContent=partial?'完整模型':'帮扶局部图'
  $('#download').href=name+'.svg'
  select(focusKey&&$('#entity-'+focusKey)?focusKey:'')
}
$('#query').oninput=buildList
$('#toggle').onclick=()=>{
  aside.classList.toggle('closed')
  if(!aside.classList.contains('closed'))$('#query').focus()
  if(!small())select(focusKey)
}
document.addEventListener('click',e=>{
  const dest=e.target.closest('[data-target]')
  if(dest)select(dest.dataset.target)
  const tab=e.target.closest('[data-tab]')
  if(tab)load(tab.dataset.tab)
})
$('#detail').onclick=()=>{
  partial=!partial
  focusKey=''
  load(mode==='CDM'?'LDM':mode)
}
$('#fit').onclick=()=>select('')
$('#real').onclick=()=>zoom(1)
$('#zin').onclick=()=>zoom(scale*1.28)
$('#zout').onclick=()=>zoom(scale/1.28)
space.addEventListener('wheel',e=>{
  e.preventDefault()
  const rect=space.getBoundingClientRect()
  zoom(scale*Math.exp(-Math.max(-180,Math.min(e.deltaY,180))*.0017),[e.clientX-rect.left,e.clientY-rect.top])
},{passive:false})
space.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return
  const node=e.target.closest('g[data-key]')
  drag={x0:e.clientX,y0:e.clientY,x,y,key:node?.dataset.key,id:e.pointerId}
  space.setPointerCapture(e.pointerId)
  space.style.cursor='grabbing'
})
space.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return
  x=drag.x+e.clientX-drag.x0
  y=drag.y+e.clientY-drag.y0
  paint()
})
space.addEventListener('pointerup',e=>{
  if(!drag||e.pointerId!==drag.id)return
  if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<5){
    if(drag.key)select(drag.key)
    else if(small())aside.classList.add('closed')
  }
  drag=null;space.style.cursor=''
})
space.addEventListener('pointercancel',()=>{drag=null;space.style.cursor=''})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){select('');return}
  if(e.target.matches('input'))return
  if(e.key==='+'||e.key==='=')zoom(scale*1.25)
  if(e.key==='-')zoom(scale/1.25)
  if(e.key==='0')select('')
})
window.addEventListener('resize',()=>select(focusKey))
buildList()
load('CDM')
