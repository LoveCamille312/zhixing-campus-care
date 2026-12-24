"""E-R 连线定义。点坐标用网格间距为单位，顺序按主表到外键表。"""
from model import LINKS, TABLES

POSITIONS = {
    'scans':(0,0), 'classes':(2,0), 'users':(3,0), 'audit_logs':(4,0), 'sessions':(5,0),
    'terms':(0,1), 'snapshots':(1,1), 'students':(2,1), 'alert_events':(3,1),
    'notices':(4,1), 'mentors':(5,1), 'reviews':(6,1),
    'alert_matches':(0,2), 'alerts':(2,2), 'assignments':(5,2), 'evaluations':(6,2),
    'rules':(0,2.88), 'levels':(1,2.88), 'rule_conditions':(1,3.54), 'indicators':(2,3.54),
    'measures':(4,3.19), 'records':(5,3.19), 'feedback':(6,3.19)
}

# 每条关系为动词、父端口、子端口和中间折点，最后一项可为标注所在的线段编号。
ROUTES = {
    'scan_author': ('发起',('T',-.09),'T',[(2.91,-.55),(0,-.55)]),
    'snapshot_author': ('录入',('L',-.065),'T',[(2.52,-.065),(2.52,-.34),(1,-.34)],2),
    'student_user': ('对应',('L',.065),('T',.11),[(2.52,.065),(2.52,.49),(2.11,.49)],2),
    'student_class': ('包含',('B',-.11),('T',-.11)),
    'audit_actor': ('记录',('R',-.065),('L',-.065)),
    'session_user': ('建立',('T',.26),'T',[(3.26,-.34),(5,-.34)]),
    'review_admin': ('审批',('T',.09),'T',[(3.09,-.55),(6,-.55)],1),
    'mentor_user': ('对应',('R',.065),'T',[(3.51,.065),(3.51,.32),(5,.32)],2),
    'assign_admin': ('派发',('B',.20),('T',-.19),[(3.20,.47),(4.5,.47),(4.5,1.48),(4.81,1.48)],1),
    'notice_user': ('接收','B','T',[(3,.635),(4,.635)],1),
    'event_actor': ('操作',('B',-.2),('T',-.2)),
    'scan_term': ('包含','T','B'),
    'hit_scan': ('产生','L','L',[(-.55,0),(-.55,2)],1),
    'snapshot_term': ('归档','R','L'),
    'alert_term': ('涵盖','B',('T',-.23),[(0,1.64),(1.77,1.64)],1),
    'alert_snapshot': ('定级',('B',.13),('T',-.07),[(1.13,1.43),(1.93,1.43)],1),
    'hit_snapshot': ('取证',('B',-.13),('R',-.07),[(.87,1.93)],1),
    'snapshot_student': ('具有','L','R'),
    'alert_student': ('关联',('B',.09),('T',.09)),
    'event_alert': ('记载',('T',.25),('B',-.2),[(2.25,1.43),(2.80,1.43)],1),
    'notice_alert': ('触发',('R',-.07),'B',[(4,1.93)],0),
    'assign_alert': ('安排',('R',.07),('L',.07)),
    'hit_alert': ('追溯',('L',.07),('R',.07)),
    'alert_level': ('标识','R','B',[(2,2.88)],0),
    'rule_level': ('定义','L','R'),
    'condition_rule': ('包含','B','L',[(0,3.54)],1),
    'condition_metric': ('限定','L','R'),
    'hit_rule': ('命中','T','B'),
    'assign_mentor': ('承接','B','T'),
    'eval_assignment': ('评估','R','L'),
    'review_eval': ('送审','T','B'),
    'assign_measure': ('用于','T',('B',-.2),[(4,2.55),(4.80,2.55)],1),
    'record_assignment': ('跟踪','B','T'),
    'feedback_assignment': ('反馈',('B',.20),'T',[(5.2,2.55),(6,2.55)],1),
}

DETAIL = {'alerts':(0,0),'assignments':(1,0),'records':(2,0),
          'reviews':(0,1),'evaluations':(1,1),'feedback':(2,1)}
DETAIL_ROUTES = {
    'assign_alert': ('安排','R','L'),
    'record_assignment': ('跟踪','R','L'),
    'feedback_assignment': ('反馈',('B',.17),'T',[(1.17,.52),(2,.52)],1),
    'eval_assignment': ('评估','B','T'),
    'review_eval': ('送审','L','R'),
}
assert set(POSITIONS)==set(TABLES)
assert {'fk_'+k for k in ROUTES}==set(LINKS)
assert {'fk_'+k for k in DETAIL_ROUTES}=={k for k,f in LINKS.items() if f['parent'] in DETAIL and f['child'] in DETAIL}

def port(spec):
    return (spec,0) if isinstance(spec,str) else spec

def path_for(key,config,rects,transform):
    fk=LINKS['fk_'+key]
    def anchor(box,spec):
        side,off=port(spec)
        cx,cy,w,h=rects[box]
        ox,oy=transform(off,off,relative=True)
        x,y={'R':(w/2,oy),'L':(-w/2,oy),'T':(ox,-h/2),'B':(ox,h/2)}[side]
        assert abs(x)<=w/2 and abs(y)<=h/2, (key,box,x,y,w,h)
        return cx+x,cy+y
    label,entry,exit,*extras=config
    bends=[] if not extras else [transform(*p) for p in extras[0]]
    line=[anchor(fk['parent'],entry),*bends,anchor(fk['child'],exit)]
    lengths=[]
    for a,b in zip(line,line[1:]):
        assert abs(a[0]-b[0])<.01 or abs(a[1]-b[1])<.01,(key,a,b)
        lengths.append(abs(a[0]-b[0])+abs(a[1]-b[1]))
        for box,(cx,cy,w,h) in rects.items():
            if max(a[0],b[0])<cx-w/2+.01 or min(a[0],b[0])>cx+w/2-.01: continue
            if max(a[1],b[1])<cy-h/2+.01 or min(a[1],b[1])>cy+h/2-.01: continue
            raise ValueError(f'{key} 穿过 {box}')
    mark=extras[1] if len(extras)>1 else lengths.index(max(lengths))
    a,b=line[mark:mark+2]
    p=.25 if key=='alert_term' else .5
    return line, (a[0]*(1-p)+b[0]*p,a[1]*(1-p)+b[1]*p), label
