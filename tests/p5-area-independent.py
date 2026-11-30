import sys,json,math,ast
from fractions import Fraction as F
data=json.load(sys.stdin)
def pt(p):return [F(str(x)) for x in p]
def area(v):
 v=list(map(pt,v));return abs(sum(p[0]*v[(i+1)%len(v)][1]-p[1]*v[(i+1)%len(v)][0] for i,p in enumerate(v)))/2
def vertices(g):
 k=g['kind']
 if k=='height':return g['vertices']
 if k in ['para','tri','trap']:
  b,h,s=g['b'],g['h'],g['s']
  if k=='tri':return [[0,0],[b,0],[s,h]]
  if k=='para':return [[0,0],[b,0],[b+s,h],[s,h]]
  return [[0,0],[b,0],[s+g['a'],h],[s,h]]
 W,H=g['W'],g['H']
 if k=='house':return [[0,0],[W,0],[W,H],[W/2,H+g['rise']],[0,H]]
 return [[0,0],[W,0],[W,H-g['ch']],[W-g['cw'],H-g['ch']],[W-g['cw'],H],[0,H]]
def cross(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])

def calculate(text):
 def visit(n):
  if isinstance(n,ast.Constant) and type(n.value) in (int,float):return F(str(n.value))
  if isinstance(n,ast.BinOp):
   a,b=visit(n.left),visit(n.right)
   if isinstance(n.op,ast.Add):return a+b
   if isinstance(n.op,ast.Sub):return a-b
   if isinstance(n.op,ast.Mult):return a*b
   if isinstance(n.op,ast.Div):return a/b
  raise AssertionError('Unexpected arithmetic syntax')
 return visit(ast.parse(text.replace('×','*').replace('÷','/').replace('−','-'),mode='eval').body)
def intersection(subject,clip):
 out=[list(map(float,p)) for p in subject]
 for i,a in enumerate(clip):
  b=clip[(i+1)%len(clip)];src=out;out=[]
  if not src:break
  for j,p in enumerate(src):
   q=src[(j+1)%len(src)];cp,cq=cross(a,b,p),cross(a,b,q)
   if cp>=-1e-8:out.append(p)
   if (cp>1e-8 and cq< -1e-8) or (cp< -1e-8 and cq>1e-8):
    t=cp/(cp-cq);out.append([p[z]+t*(q[z]-p[z]) for z in [0,1]])
 return out
task_count=0;height_count=0
for q in data['tasks']:
 g=q['figure'];v=vertices(g)
 if g['kind']=='height':
  a,b=map(pt,[v[i] for i in g['base']]);top=pt(v[g['vertex']]);dx,dy=b[0]-a[0],b[1]-a[1];good=[]
  for line in q['segments']:
   start,foot=map(pt,line['points']);assert start==top
   dot=(foot[0]-top[0])*dx+(foot[1]-top[1])*dy
   onbase=(foot[0]-a[0])*dy-(foot[1]-a[1])*dx
   if abs(float(dot))<1e-8 and abs(float(onbase))<1e-8:good.append(line['label'])
  assert good==[q['answer']],(q['id'],good);height_count+=1
 elif q['type']=='area':assert F(q['answer'])==area(v),(q['id'],q['answer'],area(v))
 elif g['kind']=='L':
  W,H,cw,ch=[g[x] for x in ['W','H','cw','ch']]
  assert area(v)==W*H-cw*ch==(W-cw)*H+cw*(H-ch)
  valid=[]
  for key,labels in q['options']:
   expressions=labels[0].split(' and ')
   assert len(expressions)==2
   if all(calculate(e)==area(v) for e in expressions):valid.append(key)
  assert valid==[q['answer']],(q['id'],valid,q['answer'])
 task_count+=1
scenes=0
for row in data['scenes']:
 g=row['g'];s=row['scene'];target=area(vertices(g));expected=target*(2 if row['step']>0 and g['kind'] in ['tri','trap'] else 1)
 assert sum(area(p) for p in s['pieces'])==expected,(g,row['step'])
 for i,p in enumerate(s['pieces']):
  for q in s['pieces'][i+1:]:
   overlap=intersection(p,q)
   assert not overlap or float(area(overlap))<1e-7,(g,'overlap',overlap)
 if s['outline']:assert area(s['outline'])-area(s['missing'])==target
 if g['kind']=='para' and row['step']==2:
  allpts=sum(s['pieces'],[]);assert (max(p[0] for p in allpts)-min(p[0] for p in allpts))*(max(p[1] for p in allpts)-min(p[1] for p in allpts))==target
 scenes+=1
print(json.dumps({'tasks':task_count,'heightTasks':height_count,'conservedScenes':scenes}))
