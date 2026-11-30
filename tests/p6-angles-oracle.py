from pathlib import Path
import json,math
r=Path(__file__).resolve().parent.parent
d=json.loads((r/'tests/p6-angles-oracle-input.json').read_text('utf8'))
for item in d['cases']:
 x,g=item['x'],item['g'];u=[v-210 for v in g['baseline']];v=[v-210 for v in g['ray']]
 dot=sum(a*b for a,b in zip(u,v))/math.hypot(*u)/math.hypot(*v)
 small=math.degrees(math.acos(max(-1,min(1,dot))))
 wanted=360-small if x['size']>180 else small
 assert abs(wanted-x['size'])<1e-6,(x,wanted)
 assert abs(math.hypot(*u)-150)<1e-7
for q in d['all']:
 if q.get('angle') and q['type']=='number':assert int(q['answer'])==q['angle']['size']
 if q.get('secondAngle'):assert q['answer']==('larger' if q['angle']['size']>q['secondAngle']['size'] else 'smaller')
 if q.get('target'):assert (q['answer']=='yes')==(q['target']==q['angle']['size'])
 if q['type']=='choice' and q['answer']=='middle':assert q['angle']['labels'][1] in q['options'][0][1][0][2:3]
out={'taskCases':len(d['all']),'independentGeometryCases':len(d['cases']),'passed':True,'method':'Vector dot product reconstructs the smaller angle from independent Cartesian endpoints; reflex targets use its complement to 360. This checks digital geometry, not physical drawing.'}
(r/'planning/p6-angles-independent-evidence.json').write_text(json.dumps(out,indent=2)+'\n',encoding='utf8')
print(json.dumps(out))
