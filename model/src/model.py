"""课程设计模型。直接从平台 DDL 解析列、约束、键和基数，对结构变化严格校验。"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
DDL = ROOT.parent / 'platform' / 'db' / 'schema.sql'
SQL = DDL.read_text(encoding='utf-8-sig')
THEMES = {
    'people': ('用户与组织', '#22569D', '#EAF3FF', '#83ACD9'),
    'metrics': ('指标与规则', '#006C65', '#E6F6F1', '#58AB9E'),
    'alert': ('学业预警', '#A04916', '#FFF2E6', '#D49C65'),
    'support': ('帮扶与审批', '#6042A2', '#F3EEFF', '#A58ED0'),
    'system': ('消息与审计', '#3F566C', '#F0F4F8', '#9AAEBF'),
}
# 实体代码 → 主题、概念图摘要、业务含义
NOTES = {
    'users': ('people', '登录名、角色', '管理员、学生和帮扶人共用登录身份。角色与启用标记控制权限。'),
    'classes': ('people', '班名、入学年', '行政班是学生分组和统计的基础。'),
    'students': ('people', '学号、班级', '复用用户主键，每位学生具有唯一学号，归属一个行政班。'),
    'mentors': ('people', '帮扶人类型', '复用用户主键，记录导师、学长或教师等类型。'),
    'terms': ('metrics', '起止日期', '当前学期标志为 1，历史学期为 NULL。唯一约束允许至多一个当前学期。'),
    'snapshots': ('metrics', '版本、四项指标', '按学生和学期追加版本，记录 GPA、挂科数、学分完成率与出勤率。'),
    'indicators': ('metrics', '代码、单位', '记录四种可用于条件比较的指标、单位和上限。'),
    'levels': ('metrics', '等级号、名称', '以数值 1、2、3 依次表示黄色、橙色、红色风险。'),
    'rules': ('metrics', '组合方式、等级', '一条启用规则按全部满足或任一满足组合条件，命中后给出风险级别。'),
    'rule_conditions': ('metrics', '比较符、阈值', '将一项指标及其比较条件绑定到规则。同一规则不重复保存相同条件。'),
    'scans': ('alert', '时间、扫描人数', '记录每次批量判定的发起人、学期、扫描人数、新增数和升级数。'),
    'alerts': ('alert', '等级、处理状态', '每名学生每学期至多一单。复合外键保证定级所用快照与学生、学期一致。'),
    'alert_matches': ('alert', '规则及实测值', '关联批次、规则、快照与预警单。证据保留当次规则内容，供事后复核。'),
    'alert_events': ('alert', '操作人、详情', '按发生时间记录单个预警案例的操作与说明。'),
    'measures': ('support', '措施名称', '可在派发时选择的帮扶措施目录。'),
    'assignments': ('support', '计划、截止日', '一个预警单至多派发一次。派发单指定帮扶人、措施、计划和截止日期。'),
    'records': ('support', '内容、进度', '帮扶人追加的过程记录，每条记录包含当时的完成进度。'),
    'feedback': ('support', '内容、满意度', '由被帮扶学生提交，评分范围为 1 到 5。'),
    'evaluations': ('support', '说明、评分', '帮扶人申请解除预警时提交，驳回后可再次评估。'),
    'reviews': ('support', '决定、意见', '每份评估至多对应一次审批，保留审批人、时间、决定和意见。'),
    'notices': ('system', '收件人、标题', '按用户保存预警相关消息，未读时已读时间为空。'),
    'audit_logs': ('system', '操作、变更摘要', '保留跨业务操作的执行人、发生时间和变更摘要。'),
    'sessions': ('system', '令牌摘要、到期日', '仅保存会话令牌的摘要，过期或失效后拒绝访问。'),
}

def fields(txt):
    return [i.strip() for i in txt.split(',')]

def parse(ddl):
    tables, links = {}, {}
    for name, body, title in re.findall(
        r"CREATE TABLE (?:IF NOT EXISTS )?(\w+) \(\s*\n(.*?)\n\) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='([^']+)';",
        ddl, re.S|re.I
    ):
        theme, brief, meaning = NOTES[name]
        tbl = tables[name] = dict(code=name, label=title, theme=theme, brief=brief, meaning=meaning,
                                   cols={}, pk=[], uk={}, idx={}, fks={}, checks=[])
        for raw in body.splitlines():
            line = raw.strip().rstrip(',')
            if not line or line.startswith('--'):
                continue
            if m := re.fullmatch(r'CONSTRAINT (\w+) FOREIGN KEY \(([^)]+)\) REFERENCES (\w+)\(([^)]+)\)', line):
                key, origin, target, dest = m.groups()
                tbl['fks'][key] = links[key] = dict(name=key, child=name, parent=target, local=fields(origin), remote=fields(dest))
            elif m := re.fullmatch(r'(UNIQUE KEY|INDEX) (\w+) \(([^)]+)\)', line):
                typ, code, members = m.groups()
                tbl['uk' if typ=='UNIQUE KEY' else 'idx'][code] = fields(members)
            elif m := re.fullmatch(r'CHECK \((.*)\)', line):
                tbl['checks'].append(m[1])
            elif m := re.fullmatch(r"(\w+) ([A-Z]+(?:\([^)]+\))?)(.*?) COMMENT '([^']+)'", line):
                code,dtype,opts,caption = m.groups()
                if 'PRIMARY KEY' in opts:
                    tbl['pk'].append(code)
                if 'UNIQUE' in opts:
                    tbl['uk'][code] = [code]
                tbl['cols'][code] = dict(code=code, type=dtype, desc=caption, options=opts.strip(),
                                         null=('NOT NULL' not in opts and 'PRIMARY KEY' not in opts))
            else:
                raise ValueError('未识别的DDL行 '+line)
    assert len(tables) == len(NOTES) == len(re.findall('CREATE TABLE',ddl,re.I))
    assert len(links) == len(re.findall('FOREIGN KEY', ddl, re.I))
    for t in tables.values():
        assert t['pk']
        for group in [t['pk'], *t['uk'].values(), *t['idx'].values()]:
            assert set(group)<=set(t['cols'])
        for c in t['cols'].values():
            code = c['code']
            c['keys']=[mark for mark, present in (
                ('P',code in t['pk']), ('F',any(code in f['local'] for f in t['fks'].values())),
                ('U',any(code in group for group in t['uk'].values())), ('I',any(code in group for group in t['idx'].values()))
            ) if present]
        for fk in t['fks'].values():
            parent = tables[fk['parent']]
            fk['one'] = any(set(k)<=set(fk['local']) for k in (t['pk'],*t['uk'].values()))
            # 快照号唯一确定学生、学期，每名学生每学期至多一单。
            assert fk['remote'] in [parent['pk'], *parent['uk'].values()]
            assert len(fk['remote'])==len(fk['local'])
            for a,b in zip(fk['local'],fk['remote']):
                assert t['cols'][a]['type']==parent['cols'][b]['type']
                assert not t['cols'][a]['null']
    return tables, links

TABLES, LINKS = parse(SQL)
COUNT = sum(len(t['cols']) for t in TABLES.values())

def pd_sql():
    # 专供 PD 的结构交换稿。展开内联唯一约束，使用旧版 MySQL 建模器可读的类型。
    out = ['-- PowerDesigner structural import only. Use platform/db/schema.sql to deploy.',
           '-- Enums mapped to VARCHAR, JSON to LONGTEXT, BOOLEAN to TINYINT.',
           '-- See the original DDL for storage, defaults, checks and procedural objects.', '']
    for n,t in TABLES.items():
        defs=[]
        for c,v in t['cols'].items():
            typ=v['type']
            if typ.startswith('ENUM('):
                typ=f"VARCHAR({max(len(s) for s in re.findall(chr(39)+'(.*?)'+chr(39),typ))})"
            typ={'BOOLEAN':'TINYINT','JSON':'LONGTEXT'}.get(typ,typ)
            extra=' AUTO_INCREMENT' if 'AUTO_INCREMENT' in v['options'] else ''
            defs.append(f'{c} {typ}'+(' NULL' if v['null'] else ' NOT NULL')+extra)
        defs.append('PRIMARY KEY ('+', '.join(t['pk'])+')')
        for k,cols in t['uk'].items():
            defs.append(f"UNIQUE KEY {k if k.startswith('uq_') else 'uq_'+n+'_'+k} ({', '.join(cols)})")
        for k,f in t['fks'].items():
            defs.append(f"CONSTRAINT {k} FOREIGN KEY ({', '.join(f['local'])}) REFERENCES {f['parent']} ({', '.join(f['remote'])})")
        out.append(f'CREATE TABLE {n} (\n    '+',\n    '.join(defs)+'\n);')
        for k,cols in t['idx'].items():
            out.append(f"CREATE INDEX {k} ON {n} ({', '.join(cols)});")
        out.append('')
    return '\n'.join(out)

if __name__=='__main__':
    print(f'{len(TABLES)} 个实体，{COUNT} 列，{len(LINKS)} 条联系')
    for k,f in LINKS.items(): print(k, f['parent'], f['child'], '0..1' if f['one'] else '0..n')
