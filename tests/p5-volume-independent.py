import json,sys,itertools
d=json.load(sys.stdin)
def cells(g):
 def box(s,a=(0,0,0)):return {tuple(p[i]+a[i] for i in range(3)) for p in itertools.product(*(range(n) for n in s))}
 if g['kind']=='block':return box(g['size'])
 if g['kind']=='remove':return box(g['size'])-box(g['cut'],g['cutAt'])
 seen=set()
 for b in g['parts']:
  new=box(b['size'],b['at']);assert not seen&new,'parts overlap';seen|=new
 return seen
counts={'numeric':0,'comparison':0,'cubicUnit':0,'scenes':0}
for q in d['tasks']:
 g=q.get('figure')
 if q['type']=='number':
  assert int(q['answer'])==len(cells(g)),q['id'];assert q['unit']==g['unit']+'³';counts['numeric']+=1
 elif q.get('rule')=='compare':
  a,b=len(cells(g['a'])),len(cells(g['b']));assert q['answer']==str(0 if a>b else 1 if b>a else 2),q['id'];counts['comparison']+=1
 elif q.get('rule')=='cubicUnit':
  answer=dict(q['options'])[q['answer']][0];assert answer in [g['unit']+'³','1 '+g['unit']+'³'];counts['cubicUnit']+=1
for row in d['scenes']:
 g=row['g'];want=cells(g);actual={tuple(p) for p in row['cells']};assert actual==want
 assert sum(len(a) for a in row['layers'])==len(want)
 for z,layer in enumerate(row['layers']):assert {tuple(p) for p in layer}=={p for p in want if p[2]==z}
 for obj in row['exposed']:
  p=tuple(obj['p']);expected=[]
  for face,delta in enumerate([(1,0,0),(0,1,0),(0,0,1)]):
   if tuple(p[i]+delta[i] for i in range(3)) not in want:expected.append(face)
  assert obj['faces']==expected
 counts['scenes']+=1
print(json.dumps(counts))
