"""生成可编辑模型、PowerDesigner 结构交换文件及逐列字典。"""
import json,re
import xml.etree.ElementTree as ET
from html import escape
from math import dist
from draw import figures, n
from layout import ROUTES
from model import ROOT, TABLES, LINKS, THEMES, COUNT, SQL, pd_sql

def write(name,data):
    (ROOT/name).write_text(data.strip()+'\n', encoding='utf-8')

def dictionary():
    lines=['# 学业预警与帮扶平台数据字典','',
           f'MySQL 8.0 的 InnoDB 表使用 utf8mb4 字符集。共 {len(TABLES)} 张表、{COUNT} 列、{len(LINKS)} 条外键。复合外键按约束计数。',
           '', '## 约束和取值约定','',
           '- P 表示主键，F 表示外键成员，U 表示唯一键成员，I 表示独立普通索引成员。完整的联合约束见各表下方。主键隐含非空。',
           '- 所有外键列均非空，子表每行只关联一个父对象。未显式指定级联动作，InnoDB 会拒绝删除被引用的父行。',
           '- 时间采用北京时间。完成率、出勤率和进度均为 0 到 100 的百分数。GPA 使用 0 到 4 的数值。挂科数为整数。',
           '- 角色 admin、mentor、student 分别对应管理员、帮扶人、学生。规则模式 all 和 any 分别要求全部条件或任一条件成立。',
           '- 预警单由 pending（待派发）转入 active（帮扶中）。提交效果评估后进入 review（待审批）。驳回或风险升级会回到 active，通过则进入 closed（已解除）。',
           '', '## 数据库对象','',
           '| 类型 | 对象 | 职责 |','|---|---|---|',
           '| 视图 | `v_latest_snapshot` | 仅保留每对学生、学期中版本最大的快照。 |',
           '| 存储过程 | `sp_rule_hits(IN p_term INT)` | 计算该学期最新快照与启用规则的命中组合，按学生和等级返回。 |',
           '| 触发器 | `tr_alert_transition` | 限制预警状态转换、禁止风险降级及归档后修改，补齐解除时间。 |',
           '| 触发器 | `tr_snapshot_immutable` | 禁止修改已存快照。 |',
           '| 触发器 | `tr_snapshot_no_delete` | 禁止删除历史快照。 |',
           '| 普通索引 | `idx_alert_queue` | 支持按状态筛选、按更新时间排列的预警队列。 |',
           '| 普通索引 | `idx_notice_read` | 支持按阅读时间筛选、按发送时间排列的通知查询。 |',
           '| 普通索引 | `idx_session_expiry` | 支持按失效时间筛查会话。 |',
           '', '## 实体目录','',
           '| 序号 | 业务域 | 实体 | 表名 | 列数 | 外键数 |','|---:|---|---|---|---:|---:|']
    for i,(key,t) in enumerate(TABLES.items(),1):
        lines.append(f'| {i} | {THEMES[t["theme"]][0]} | [{t["label"]}](#{key}) | `{key}` | {len(t["cols"])} | {len(t["fks"])} |')
    lines.extend(['','## 联系与基数','','“子表行数”是给定一条父表记录时允许的子表记录数量。每条子记录均引用一条父记录。','',
                  '| 父表 | 联系 | 子表 | 子表行数 | 外键名 |','|---|---|---|---:|---|'])
    for k,f in LINKS.items():
        lines.append(f'| {TABLES[f["parent"]]["label"]} | {ROUTES[k[3:]][0]} | {TABLES[f["child"]]["label"]} | {"0..1" if f["one"] else "0..N"} | `{k}` |')
    lines.extend(['','`fk_alert_snapshot` 按快照号、学期号、学生号联合引用。由于 `alerts` 对学生和学期设置唯一约束，同一快照最多为一张预警单定级。'])
    for i,(key,t) in enumerate(TABLES.items(),1):
        lines.extend(['',f'<a id="{key}"></a>','',f'## {i:02d}　{t["label"]}　`{key}`','',t['meaning'],'',
                      '| 列 | 业务含义 | MySQL 类型 | 可空 | 键 | 生成及默认值 |','|---|---|---|:---:|---|---|'])
        for code,c in t['cols'].items():
            opt=re.sub(r'\b(NOT NULL|NULL|PRIMARY KEY|UNIQUE)\b','',c['options']).strip()
            lines.append(f'| `{code}` | {c["desc"]} | `{c["type"]}` | {"是" if c["null"] else "否"} | {" ".join(c["keys"]) or "—"} | '+('`'+opt+'`' if opt else '—')+' |')
        lines.extend(['','- 主键 `('+', '.join(t['pk'])+')`'])
        for label,group in [('唯一约束','uk'),('普通索引','idx')]:
            for code,cols in t[group].items():
                lines.append(f'- {label} `{code} ({", ".join(cols)})`')
        for name,f in t['fks'].items():
            lines.append(f'- 外键 `{name} ({", ".join(f["local"])})` → `{f["parent"]} ({", ".join(f["remote"])})`')
        for clause in t['checks']:
            lines.append(f'- 检查 `{clause}`')
    return '\n'.join(lines)

def pd_vbs():
    lines=['''\x27 PowerDesigner 内置脚本编辑器专用。在空白 PDM 导入 PowerDesigner.sql 后运行。
' 使用匹配的表和列代码补齐中文名称，保留原代码。不会连接数据库或保存文件。
Option Explicit
Sub SetChineseNames()
    Dim mdl, tbl, col, rel, labels, descriptions, key, total
    Set mdl = ActiveModel
    If mdl Is Nothing Then
        Output "请先打开课程设计的 PDM。"
        Exit Sub
    End If
    If Not mdl.IsKindOf(PdPDM.cls_Model) Then
        Output "当前模型不是 PDM。"
        Exit Sub
    End If
    Set labels = CreateObject("Scripting.Dictionary")
    Set descriptions = CreateObject("Scripting.Dictionary")''']
    for code,t in TABLES.items():
        lines.append(f'    labels.Add "{code}", "{t["label"]}"')
        lines.append(f'    descriptions.Add "{code}", "{t["meaning"]}"')
        for k,c in t['cols'].items():
            title=c['desc'] if k!='is_current' else '是否当前学期'
            lines.append(f'    labels.Add "{code}.{k}", "{title}"')
    lines.append('''    If mdl.Tables.Count <> 23 Or mdl.References.Count <> 34 Then
        Output "预期 23 张表和 34 条引用，实际 " & mdl.Tables.Count & " 张表和 " & mdl.References.Count & " 条引用。请核对导入结果。"
        Exit Sub
    End If
    total = 0
    For Each tbl In mdl.Tables
        key = LCase(tbl.Code)
        If Not labels.Exists(key) Then
            Output "未知表 " & key
            Exit Sub
        End If
        For Each col In tbl.Columns
            If Not labels.Exists(key & "." & LCase(col.Code)) Then
                Output "未知列 " & key & "." & col.Code
                Exit Sub
            End If
            total = total + 1
        Next
    Next
    If total <> 122 Then
        Output "列数不符，请核对导入结果。"
        Exit Sub
    End If
    For Each tbl In mdl.Tables
        key = LCase(tbl.Code)
        tbl.SetNameAndCode labels(key), tbl.Code
        tbl.Comment = descriptions(key)
        For Each col In tbl.Columns
            col.SetNameAndCode labels(key & "." & LCase(col.Code)), col.Code
        Next
    Next
    Output "已为 23 张表、122 个字段添加中文名。请检查引用与图形排布，再另存为 PDM。"
End Sub
Call SetChineseNames()''')
    return '\n'.join(lines)

def drawio(figs):
    doc=ET.Element('mxfile',host='app.diagrams.net',compressed='false')
    for g in figs:
        if g.detail: continue
        tab={'CDM':'概念模型','LDM':'逻辑模型','PDM':'物理模型'}[g.kind]
        page=ET.SubElement(doc,'diagram',id=g.kind,name=g.kind+' '+tab)
        model=ET.SubElement(page,'mxGraphModel',grid='1',gridSize='10',guides='1',connect='1',
                             arrows='1',fold='1',page='1',pageScale='1',pageWidth=str(g.W),pageHeight=str(g.H))
        root=ET.SubElement(model,'root')
        ET.SubElement(root,'mxCell',id='0')
        ET.SubElement(root,'mxCell',id='1',parent='0')
        def vertex(i,cap,x,y,w,h,style):
            cell=ET.SubElement(root,'mxCell',id=i,parent='1',vertex='1',value=cap,style=style)
            ET.SubElement(cell,'mxGeometry',x=n(x),y=n(y),width=n(w),height=n(h),**{'as':'geometry'})
        vertex('caption','学业预警与帮扶平台　'+g.kind+' '+tab,54,26,1240,64,
               'text;align=left;verticalAlign=middle;fontSize=34;fontStyle=1;fontColor=#162F45;fontFamily=Microsoft YaHei;')
        for key,(x,y,w,h) in g.rects.items():
            t=TABLES[key]
            _,color,fill,border=THEMES[t['theme']]
            if g.cdm:
                cap=f'<b style="font-size:26px">{t["label"]}</b><br><span style="font-size:17px">{t["brief"]}</span>'
                style=f'rounded=1;arcSize=10;html=1;fontFamily=Microsoft YaHei;fillColor={fill};strokeColor={border};fontColor={color};strokeWidth=2;'
            else:
                rows=[f'<div style="line-height:35px;background:{color};color:white;font-size:19px;font-weight:700">　{t["label"]}　{key}</div>']
                for c in t['cols'].values():
                    k=''.join(m for m in c['keys'] if m!='I' or not g.ldm)+('?' if c['null'] else '')
                    typ='ENUM' if c['type'].startswith('ENUM(') else c['type']
                    desc=c['desc'] if c['code']!='is_current' else '是否当前学期'
                    rows.append(f'<div style="padding:0 12px;line-height:22px"><b style="color:{color}">{k}</b>　{c["code"]}　{escape(desc if g.ldm else typ)}</div>')
                if not g.ldm:
                    for prefix,group in [('U',t['uk']),('I',t['idx'])]:
                        for members in group.values():
                            if prefix=='U' and len(members)==1: continue
                            rows.append(f'<div style="padding:0 12px;color:{color};background:{fill};line-height:22px">{prefix} ({", ".join(members)})</div>')
                cap=''.join(rows)
                style=f'html=1;align=left;verticalAlign=top;spacing=0;fontSize=15;fontFamily=Microsoft YaHei;fillColor=#FFFFFF;strokeColor={border};fontColor=#223A50;strokeWidth=2;'
            vertex(key,cap,x-w/2,y-h/2,w,h,style)
        for key,(points,mark,label) in g.connections.items():
            f=LINKS['fk_'+key]
            ports=[]
            for prefix,table,p in [('exit',f['parent'],points[0]),('entry',f['child'],points[-1])]:
                cx,cy,w,h=g.rects[table]
                ports.append(f'{prefix}X={round((p[0]-cx)/w+.5,6)};{prefix}Y={round((p[1]-cy)/h+.5,6)};{prefix}Perimeter=0;')
            marker='ERzeroToOne' if f['one'] else 'ERzeroToMany'
            style=''.join(ports)+f'edgeStyle=none;rounded=0;startArrow=ERmandOne;endArrow={marker};startSize=14;endSize=14;strokeWidth=2;strokeColor=#526B80;fontColor=#49647A;fontSize=18;labelBackgroundColor=#ffffff;'
            e=ET.SubElement(root,'mxCell',id=f['name'],value=label,parent='1',edge='1',source=f['parent'],target=f['child'],style=style)
            total=sum(dist(a,b) for a,b in zip(points,points[1:]))
            pos=0
            for a,b in zip(points,points[1:]):
                if abs(dist(a,mark)+dist(mark,b)-dist(a,b))<.001:
                    pos+=dist(a,mark)
                    break
                pos+=dist(a,b)
            geo=ET.SubElement(e,'mxGeometry',relative='1',x=str(round(2*pos/total-1,6)),y='0',**{'as':'geometry'})
            if len(points)>2:
                arr=ET.SubElement(geo,'Array',**{'as':'points'})
                for x,y in points[1:-1]: ET.SubElement(arr,'mxPoint',x=n(x),y=n(y))
    ET.indent(doc)
    return ET.tostring(doc,encoding='unicode')

def generate():
    figs=list(figures())
    for f in figs: write(f.name+'.svg',f.render())
    write('学业预警与帮扶.drawio',drawio(figs))
    write('数据字典.md',dictionary())
    write('PowerDesigner.sql',pd_sql())
    write('PowerDesigner_中文名.vbs.txt',pd_vbs())
    model={'tables':TABLES,'relations':LINKS,'themes':THEMES,'figures':{f.name:f.render() for f in figs}}
    write('src/model-data.js','window.campusModel='+json.dumps(model,ensure_ascii=False,indent=2)+';')

if __name__=='__main__': generate()
