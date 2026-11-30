from pathlib import Path
from fractions import Fraction as F
import json
r=Path(__file__).resolve().parent.parent;d=json.loads((r/'tests/p6-circumference-oracle-input.json').read_text('utf8'))
def value(q):
 op=q['operation']
 if op=='ratio':return F(q['circumference'])/F(q['diameter'])
 p=F(q['pi'])
 if op=='inverse':return F(q['circumference'])/p/(2 if q['target']=='radius' else 1)
 radius=F(q['radius']);full=2*p*radius
 if op=='circle':return full
 if op=='part':return full/(4 if q['shape']=='quarter' else 2)+(2*radius if q['target']=='perimeter' else 0)
 return full/(2 if q['shape']=='cap' else 1)+2*F(q['straight'])+(2*radius if q['shape']=='cap' else 0)
for q in d['all']:
 if q['operation']=='method':assert (q['answer']=='yes')==q['suitable'];continue
 if q['operation']=='pi':assert q['answer']=='approx' and q['pi'] in ['3.14','22/7'];continue
 assert value(q)==F(q['answer']),q['id']
for x in d['cases']:
 expected=value(x['q'])
 if x['q']['operation']=='ratio':expected=F((expected*1000+F(1,2)).numerator//(expected*1000+F(1,2)).denominator,1000)
 assert expected==F(x['result']),x
out={'passed':True,'taskCases':len(d['all']),'modelCases':len(d['cases']),'method':'Python Fraction reconstructs circle fractions plus exposed straight edges, inverse values, and rounded measured ratios. Classification checks do not verify actual physical measurements.'}
(r/'planning/p6-circumference-independent-evidence.json').write_bytes((json.dumps(out,indent=2)+'\n').encode('utf8'));print(json.dumps(out))
