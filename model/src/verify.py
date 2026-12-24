"""仅依赖 Python 标准库。核对 DDL、关系图、字典、结构交换稿和可编辑源文件。"""
import json,re,struct
from xml.etree import ElementTree as ET
from model import TABLES, LINKS, COUNT, ROOT, SQL, pd_sql
from export import dictionary,pd_vbs,drawio
from draw import figures

def read(path):
    return (ROOT/path).read_text(encoding='utf-8').strip()

def main():
    assert len(TABLES)==23 and len(LINKS)==34 and COUNT==122
    assert len([f for f in LINKS.values() if f['one']])==5
    assert sum(len(t['checks']) for t in TABLES.values())==11
    assert sum(len(t['idx']) for t in TABLES.values())==3
    assert sum(len(t['uk']) for t in TABLES.values())==16
    assert {'tr_alert_transition','tr_snapshot_immutable','tr_snapshot_no_delete'}==set(re.findall(r'CREATE TRIGGER (\w+)', SQL))
    assert 'VIEW v_latest_snapshot AS' in SQL and 'CREATE PROCEDURE sp_rule_hits(' in SQL
    assert read('PowerDesigner.sql')==pd_sql().strip()
    assert read('PowerDesigner_中文名.vbs.txt')==pd_vbs().strip()
    assert read('数据字典.md')==dictionary().strip()
    print('DDL 与字典、结构交换稿匹配。共 23 表、122 列、34 条联系。')
    payload=read('src/model-data.js')
    data=json.loads(payload.split('=',1)[1][:-1])
    assert data['tables']==TABLES and data['relations']==LINKS
    figs=list(figures())
    for g in figs:
        s=read(g.name+'.svg')
        assert s==g.render().strip()==data['figures'][g.name].strip()
        tree=ET.fromstring(s)
        entities={node.get('data-key'):node for node in tree.findall('.//*[@data-key]')}
        edges={node.get('id')[9:]:node for node in tree.findall('.//*[@data-from]')}
        assert set(entities)==set(g.pos)
        assert set(edges)=={'fk_'+key for key in g.connections}
        for k,edge in edges.items():
            f=LINKS[k]
            assert (edge.get('data-from'),edge.get('data-to'))==(f['parent'],f['child'])
        if not g.cdm:
            for k,node in entities.items():
                assert list(TABLES[k]['cols'])==[c.get('data-field') for c in node.findall('.//*[@data-field]')]
        png=(ROOT/(g.name+'.png')).read_bytes()
        assert png.startswith(b'\x89PNG')
        w,h=struct.unpack('>II',png[16:24])
        assert w>=g.W and abs(w/h-g.W/g.H)<.002
        print(f'{g.name}：{len(entities)} 实体，{len(edges)} 联系，{w} × {h} px。')
    xml=read('学业预警与帮扶.drawio')
    assert xml==drawio(figs).strip()
    doc=ET.fromstring(xml)
    assert [d.get('id') for d in doc]==['CDM','LDM','PDM']
    for diagram in doc:
        nodes={i.get('id') for i in diagram.findall('.//mxCell[@vertex="1"]')}
        assert nodes=={'caption',*TABLES}
        arcs={i.get('id'):i for i in diagram.findall('.//mxCell[@edge="1"]')}
        assert set(arcs)==set(LINKS)
        for k,arc in arcs.items():
            assert arc.get('source')==LINKS[k]['parent'] and arc.get('target')==LINKS[k]['child']
    print('三个可编辑图页均无缺失实体或断开的连接。')
    print('校验通过。')

if __name__=='__main__': main()
