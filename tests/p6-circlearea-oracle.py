from pathlib import Path
from fractions import Fraction as F
import json,math
R=Path(__file__).resolve().parent.parent
d=json.loads((R/'tests/p6-circlearea-oracle-input.json').read_text('utf8'))
def answer(q):
 r=F(q['radius']);whole=F(q['pi'])*r*r
 if q['operation']=='circle':return whole
 if q['operation']=='part':return whole*F({'half':'1/2','quarter':'1/4','threequarter':'3/4'}[q['shape']])
 if q['shape']=='cutout':return (2*r)**2-whole
 return (2*r)*F(q['straight'])+whole*(F(1,2) if q['shape']=='cap' else 1)
tasks=[q for q in d['all'] if q['type']=='decimal']
for q in tasks+d['modelCases']:assert F(q['answer'])==answer(q),q
pieces=[]
for n in d['pieceCounts']:
 r=76;theta=math.pi/n;u=r*math.sin(theta);h=r*math.cos(theta)
 # Each rigid sector has angle 2*pi/n; all n retain the original disk area.
 assert math.isclose(n*(2*math.pi/n)*r*r/2,math.pi*r*r)
 # Neighboring fans share their straight radius and occupy opposite sides.
 assert math.isclose(u*u+h*h,r*r)
 pieces.append({'pieces':n,'halfChord':u,'height':h,'sagitta':r-h,'baseChordTotal':n*u,'targetHalfCircumference':math.pi*r})
assert all(pieces[i]['sagitta']>pieces[i+1]['sagitta'] for i in range(2))
e={'numericTaskCases':len(tasks),'modelCases':len(d['modelCases']),'allPassed':True,'pieceGeometry':pieces,'limitations':'Independent arithmetic and geometry calculations, not classroom or physical cutting evidence.'}
(R/'planning/p6-circlearea-independent-evidence.json').write_bytes((json.dumps(e,indent=2)+'\n').encode('utf8'));print(json.dumps(e))
