from pathlib import Path
from fractions import Fraction as F
import ast,json,re
R=Path(__file__).resolve().parents[1];D=json.loads((R/'tests/p6-equations-oracle-input.json').read_text('utf8'))
def n(x):return F(str(x).rstrip('%'))/(100 if str(x).endswith('%') else 1)
def expr(s,x):
 s=s.strip()
 s=re.sub(r'(?<=[\d)])(?=x)', '*', s)
 s=re.sub(r'(\d+(?:\.\d+)?)%',r'(\1/100)',s)
 tree=ast.parse(s,mode='eval')
 def go(t):
  if isinstance(t,ast.Expression):return go(t.body)
  if isinstance(t,ast.Constant):return F(ast.get_source_segment(s,t))
  if isinstance(t,ast.Name) and t.id=='x':return x
  if isinstance(t,ast.UnaryOp) and isinstance(t.op,ast.USub):return -go(t.operand)
  if isinstance(t,ast.BinOp):
   a,b=go(t.left),go(t.right)
   if isinstance(t.op,ast.Add):return a+b
   if isinstance(t.op,ast.Sub):return a-b
   if isinstance(t.op,ast.Mult):return a*b
   if isinstance(t.op,ast.Div):return a/b
  raise AssertionError(ast.dump(t))
 return go(tree)
def pair(eq):
 return tuple((expr(s,F(1))-expr(s,F(0)),expr(s,F(0))) for s in eq.split('='))
for q in D['all']:
 x=n(q['solution']);left,right=q['equation'].split('=');assert expr(left,x)==expr(right,x),q['id']
 assert q['answer'].split(',')[-1]==q['solution']
 # Independently reconstruct the stated shape quantity.
 if 'shape' in q:
  a=n(q['known']);actual={'triangle':a*x/2,'trapezium':(x+n(q['extra']))*a/2,'rectangle-area':a*x,'rectangle-perimeter':2*(x+a)}[q['shape']]
  assert actual==n(q['c']),q['id']
for q in D['modelCases']:
 k,a,b,c=q['p'];a,b,c=map(n,(a,b,c));x=[(c-b)/a,(c+b)/a,c/a-b,c/a+b,c/(a+b),c/(a-b) if a!=b else 0][k]
 assert x==n(q['solution']),q
 for s in q['stages']:assert expr(s['left'],x)==expr(s['right'],x)
checks=[q for q in D['all'] if q['id'].startswith('p6-eqcheck')];teaching=[q for q in D['all'] if q not in checks];matches=[]
for q in checks:
 for t in teaching:
  if pair(q['equation'])==pair(t['equation']):matches.append([q['id'],t['id']])
bankeq=[]
for b in D['bank']:
 m=b.get('meta',{}).get('source',{}).get('numberModel6',{});eq=m.get('equation')
 if not eq:
  for f in b.get('fields',[]):
   spec=f.get('algebra6Spec')
   if spec and spec.get('mode')=='equation':eq=spec['expected']
 if not eq:
  for f in b.get('fields',[]):
   if f.get('options'):
    candidate=f['options'][int(f['answer'])][0]
    if '=' in candidate:eq=candidate
 if eq:
  try:bankeq.append((b['id'],pair(eq)))
  except (SyntaxError,AssertionError):pass
bankmatches=[[q['id'],id] for q in checks for id,p in bankeq if pair(q['equation'])==p]
activity=['0.5*x+1=4','(2/3)*x-1=3','25%*(x+2)=2','1.5*(x-1)=6','2*x+3*x=7.5','5*x-2*x=4.5','0.75*x=30','3*x/2=12','2*(x+2.5)=17']
activitymatches=[[q['id'],eq] for q in checks for eq in activity if pair(q['equation'])==pair(eq)]
modelmatches=[[q['id'],i] for q in checks for i,m in enumerate(D['modelCases'][-21:]) if pair(q['equation'])==pair(m['stages'][0]['left']+'='+m['stages'][0]['right'])]
result=dict(taskCalculations=len(D['all']),modelCases=len(D['modelCases']),checkToTeachingMatches=matches,existingBankTasks=len(D['bank']),bankEquationsParsed=len(bankeq),checkToBankMatches=bankmatches,activityModelsScreened=len(activity),checkToActivityMatches=activitymatches,checkToPresetMatches=modelmatches,method='Independent Python Fraction arithmetic and bounded AST; compare corresponding linear sides, not only solutions. Nine exposed activity equations transcribed from existing activity and teacher keys.',limits='Not evidence of pupil novelty, explanation quality, physical balance work or classroom readiness.')
(R/'planning/p6-equations-independent-evidence.json').write_text(json.dumps(result,indent=2),encoding='utf8');print(json.dumps(result))
