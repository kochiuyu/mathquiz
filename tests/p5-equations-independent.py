import ast,re,json,sys
from fractions import Fraction as F
rows=json.load(sys.stdin)
def calc(s,v,x):
 s=re.sub(r'(\d)([xnk])',r'\1*\2',s.replace('−','-'))
 def walk(n):
  if isinstance(n,ast.Constant) and type(n.value)==int:return F(n.value)
  if isinstance(n,ast.Name) and n.id==v:return F(x)
  if isinstance(n,ast.BinOp):
   a,b=walk(n.left),walk(n.right)
   if isinstance(n.op,ast.Add):return a+b
   if isinstance(n.op,ast.Sub):return a-b
   if isinstance(n.op,ast.Mult):return a*b
   if isinstance(n.op,ast.Div):return a/b
  raise AssertionError(ast.dump(n))
 return walk(ast.parse(s,mode='eval').body)
n=0;forms=set()
for q in rows:
 if q.get('equation'):
  k,a,b,c=q['params'];forms.add(k);v=q['variable'];l,r=q['equation'].split('=')
  assert a>0 and all(type(i)==int and i>=0 for i in [a,b,c])
  slope=calc(l,v,1)-calc(l,v,0);ans=(calc(r,v,0)-calc(l,v,0))/slope
  assert ans>=0 and calc(l,v,ans)==calc(r,v,ans),q['id']
  if q['type']=='fraction':assert F(q['answer'])==ans,q['id']
  elif q['type']=='equation':
   lhs,rhs=q['answer'].split('=')
   for x in [0,1,7]:assert calc(lhs,v,x)==calc(l,v,x) and calc(rhs,v,x)==calc(r,v,x),q['id']
  else:assert q['answer']==('0' if calc(l,v,F(q['trial']))==calc(r,v,0) else '1'),q['id']
  n+=1
 elif q.get('balance'):
  a,b,c=q['balance'];assert int(q['options'][int(q['answer'])][1][0])==a+b-c
assert forms==set(range(8))
print(json.dumps({'equationTasks':n,'forms':len(forms),'tasks':len(rows)}))
