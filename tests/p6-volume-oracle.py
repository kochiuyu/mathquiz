from pathlib import Path
from fractions import Fraction as F
import json
r=Path(__file__).resolve().parent.parent;d=json.loads((r/'tests/p6-volume-oracle-input.json').read_text('utf8'))
for q in d['all']:
 op=q['operation']
 if op=='method':assert (q['answer']=='yes')==q['suitable'];continue
 if op=='convert':v=F(q['value'])*F(q['factor'])
 elif op=='capacity':v=F(q['dimensions'][0])*F(q['dimensions'][1])*F(q['dimensions'][2])/1000
 elif op=='cup':v=F(q['after'])-F(q['before']);assert q['scale']['after']-q['scale']['before']==v
 elif op=='tank':v=F(q['length'])*F(q['width'])*(F(q['after'])-F(q['before']))
 elif op=='overflow':v=F(q['collected'])
 assert F(q['answer'])==v,q['id']
for x in d['cases']:
 v=x['v'];expected=F(v['collected']) if x['method']=='overflow' else F(v['after'])-F(v['before'])
 if x['method']=='tank':expected*=F(v['length'])*F(v['width'])
 assert expected==F(x['result']),x
out={'passed':True,'taskCases':len(d['all']),'modelCases':len(d['cases']),'method':'Independent Python Fraction arithmetic reconstructs all conversion, capacity, cup, tank-rise and overflow results. It does not verify physical observations.'}
(r/'planning/p6-volume-independent-evidence.json').write_bytes((json.dumps(out,indent=2)+'\n').encode('utf8'));print(json.dumps(out))
