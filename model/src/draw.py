"""生成独立、可缩放的三层模型图和用于报告的局部图。"""
from html import escape
from math import hypot
from xml.etree import ElementTree as ET
from layout import POSITIONS, ROUTES, DETAIL, DETAIL_ROUTES, path_for
from model import ROOT, TABLES, LINKS, THEMES, COUNT

DARK='#162F45'
TEXT='#223A50'
MUTED='#49647A'
LINE='#526B80'
PALE='#DCE5ED'
WHITE='#FFFFFF'
# 保持 PNG、矢量图和可编辑图中对象的几何尺寸一致。
def n(x): return f'{x:.2f}'.rstrip('0').rstrip('.')
def xy(p): return f'{n(p[0])},{n(p[1])}'

class Fig:
    def __init__(self,kind,detail=False):
        self.kind,self.detail=kind,detail
        self.name=kind+('_detail' if detail else '')
        self.cdm=kind=='CDM'
        self.ldm=kind=='LDM'
        self.pos=DETAIL if detail else POSITIONS
        self.routes=DETAIL_ROUTES if detail else ROUTES
        self.sx, self.sy= (294,300) if self.cdm else ((532,406) if detail else (574,580))
        self.ox, self.oy= (224,332) if self.cdm else ((246,261) if detail else (395,520))
        self.W,self.H= (2130,1564) if self.cdm else ((1556,884) if detail else (4120,2868))
        self.rects={}
        for k,v in self.pos.items():
            w,h=(183,96) if self.cdm else (390,self.card_height(k))
            self.rects[k]=(*self.grid(*v),w,h)
        self.connections = {key:path_for(key,val,self.rects,self.grid) for key,val in self.routes.items()}

    def grid(self,x,y,relative=False):
        return (0 if relative else self.ox)+x*self.sx,(0 if relative else self.oy)+y*self.sy

    def card_height(self,key):
        extra = 0
        if self.kind=='PDM':
            extra = 24 * (len(TABLES[key]['idx']) + len([k for k in TABLES[key]['uk'].values() if len(k)>1]))
        return 52+23*len(TABLES[key]['cols'])+extra

    def box(self,x,y,w,h,fill,stroke='none',sw=1,r=0):
        self.s.append(f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    def dot(self,x,y,r,fill,stroke='none',sw=1):
        self.s.append(f'<circle cx="{n(x)}" cy="{n(y)}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    def text(self,x,y,value,size=18,color=TEXT,weight=400,align='start',mono=False):
        if not value: return
        font='Consolas,monospace' if mono else 'Arial,Microsoft YaHei,SimHei,sans-serif'
        self.s.append(f'<text x="{n(x)}" y="{n(y)}" fill="{color}" font-size="{size}" font-weight="{weight}" text-anchor="{align}" font-family="{font}">{escape(value)}</text>')
    def stroke(self,points,color=LINE,width=2.5):
        self.s.append(f'<polyline points="{" ".join(map(xy,points))}" stroke="{color}" stroke-width="{width}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>')
    def crow(self,a,b,end):
        dx,dy=b[0]-a[0],b[1]-a[1]
        d=hypot(dx,dy)
        dx,dy=dx/d,dy/d
        def off(t,z=0): return a[0]+dx*t-dy*z,a[1]+dy*t+dx*z
        if end in ('single','opt'):
            self.stroke([off(8,-8),off(8,8)])
            if end=='single':
                self.stroke([off(15,-8),off(15,8)])
        else:
            self.stroke([off(0,-8),off(14),off(0,8)])
        if end!='single':
            self.dot(*off(21),5.5,WHITE,LINE,2.5)

    def heading(self):
        if self.cdm:
            self.text(54,54,'学业预警与帮扶平台',34,DARK,700)
            self.text(54,96,'概念数据模型   CDM     /     23 个实体，34 条联系',23,MUTED)
            for i,(_,entry) in enumerate(THEMES.items()):
                label,color,fill,border=entry
                x=766+i*204
                self.dot(x,42,8,color)
                self.text(x+18,50,label,23,color,700)
            self.stroke([(54,116),(self.W-54,116)],PALE,2)
        elif self.detail:
            self.text(50,44,('逻辑模型' if self.ldm else '物理模型')+'    从预警派发到解除审批',27,DARK,700)
            self.text(self.W-42,44,'P 主键　 F 外键　 U 唯一键成员　'+('' if self.ldm else 'I 普通索引成员　')+'? 可空',18,MUTED,400,'end')
            self.stroke([(49,63),(self.W-42,63)],PALE,2)
        else:
            self.text(100,67,'学业预警与帮扶平台',46,DARK,700)
            self.text(100,120,('逻辑数据模型   LDM' if self.ldm else '物理数据模型   PDM      MySQL 8.0    InnoDB    utf8mb4')+f'      /      23 张表，{COUNT} 个属性，34 个外键',30,MUTED)
            for i,(_,entry) in enumerate(THEMES.items()):
                label,color,fill,border=entry
                x=2100+i*312
                self.dot(x,60,10,color)
                self.text(x+25,70,label,30,color,700)
            self.text(2100,120,'P 主键　 F 外键　 U 唯一键成员　'+('' if self.ldm else 'I 普通索引成员　')+'? 可空',26,MUTED)
            self.stroke([(100,147),(self.W-100,147)],PALE,2)

    def tail(self):
        if self.detail:
            self.stroke([(48,self.H-52),(self.W-42,self.H-52)],PALE,2)
            self.text(50,self.H-20,'图中仅展开这六张表之间的联系。'+('完整模型包含用户、学生、快照、风险等级等外部实体。' if self.ldm else '复合键以括号标出成员，枚举的可选值见数据字典。'),19,MUTED)
            return
        y=self.H-(78 if self.cdm else 125)
        self.stroke([(54,y),(self.W-54,y)],PALE,2)
        for x,mode,label in [(57,'single','恰好 1'),(244,'opt','0 或 1'),(431,'many','0 或多条')]:
            a,b=(x,y+38),(x+62,y+38)
            self.stroke([a,b])
            self.crow(a,b,mode)
            self.text(x+77,y+46,label,22,MUTED)
        self.text(784,y+46,'从双竖线端读向圆圈端。连线交叉处没有连接。',22,MUTED)
        if not self.cdm:
            self.text(784,y+87,'唯一键成员可能组成联合约束。完整列定义、检查条件、引用列及索引顺序见数据字典。',22,MUTED)
            if not self.ldm:
                self.text(2450,y+45,'视图  v_latest_snapshot       存储过程  sp_rule_hits',22,MUTED)
                self.text(2450,y+87,'触发器  tr_alert_transition   tr_snapshot_immutable   tr_snapshot_no_delete',22,MUTED)

    def entity(self,k):
        t=TABLES[k]
        title=t['label']
        _,color,fill,border=THEMES[t['theme']]
        cx,cy,w,h=self.rects[k]
        x,y=cx-w/2,cy-h/2
        self.s.append(f'<g id="entity-{k}" data-key="{k}"><title>{escape(title+"  "+t["meaning"])}</title>')
        if self.cdm:
            self.box(x,y,w,h,fill,border,2.3,11)
            self.text(cx,cy-4,title,27,color,700,'middle')
            self.text(cx,cy+27,t['brief'],18,MUTED,400,'middle')
        else:
            self.box(x,y,w,h,WHITE,border,2,8)
            self.box(x,y,w,42,color,'none',1,8)
            self.box(x,y+20,w,22,color)
            self.text(x+13,y+28,title,20,WHITE,700)
            self.text(x+w-13,y+28,k,19,WHITE,700,'end',True)
            yy=y+46
            for i,c in enumerate(t['cols'].values()):
                mark=''.join(j for j in c['keys'] if j!='I' or not self.ldm)+('?' if c['null'] else '')
                if i%2==1: self.box(x+2,yy,w-4,23,'#F4F7FA')
                self.s.append(f'<g data-field="{c["code"]}"><title>{escape(c["desc"]+"　"+c["type"]+" "+c["options"])}</title>')
                self.text(x+13,yy+17,mark,15,color,700,'start',True)
                if self.ldm:
                    desc=c['desc'] if c['code']!='is_current' else '是否当前学期'
                    self.text(x+56,yy+17,desc,16,TEXT)
                    self.text(x+w-12,yy+17,c['code'],16,MUTED,400,'end',True)
                else:
                    self.text(x+56,yy+17,c['code'],17,TEXT,400,'start',True)
                    dtype='ENUM' if c['type'].startswith('ENUM(') else c['type']
                    self.text(x+w-12,yy+17,dtype,16,MUTED,400,'end',True)
                self.s.append('</g>')
                yy+=23
            if self.kind=='PDM':
                for prefix,group in [('U',t['uk']),('I',t['idx'])]:
                    for code,items in group.items():
                        if prefix=='U' and len(items)==1: continue
                        line=prefix+' ('+', '.join(items)+')'
                        self.box(x+2,yy,w-4,23,fill)
                        self.text(x+12,yy+17,line,15 if len(line)<41 else 14,color,700,'start',True)
                        yy+=24
        self.s.append('</g>')
    def render(self):
        self.s=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.W}" height="{self.H}" viewBox="0 0 {self.W} {self.H}">']
        self.box(0,0,self.W,self.H,WHITE)
        self.heading()
        for key,(points,mark,label) in self.connections.items():
            f=LINKS['fk_'+key]
            self.s.append(f'<g id="relation-fk_{key}" data-from="{f["parent"]}" data-to="{f["child"]}"><title>fk_{key}   {f["parent"]} → {f["child"]}</title>')
            self.stroke(points,WHITE,11)
            self.stroke(points)
            self.crow(points[0],points[1],'single')
            self.crow(points[-1],points[-2],'opt' if f['one'] else 'many')
            self.s.append('</g>')
        for key,(points,(x,y),label) in self.connections.items():
            self.box(x-25,y-15,50,30,WHITE)
            self.text(x,y+7,label,19,MUTED,700,'middle')
        for k in self.pos: self.entity(k)
        self.tail()
        self.s.append('</svg>')
        data='\n'.join(self.s)+'\n'
        ET.fromstring(data)
        return data

def figures():
    for mode in ('CDM','LDM','PDM'):
        yield Fig(mode)
        if mode!='CDM':
            yield Fig(mode,True)

if __name__=='__main__':
    for fig in figures():
        (ROOT/(fig.name+'.svg')).write_text(fig.render(),encoding='utf-8')
        print(fig.name,fig.W,fig.H)
