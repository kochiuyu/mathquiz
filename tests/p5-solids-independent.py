import sys,json,itertools,math
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def scale(a,k):return tuple(x*k for x in a)
def normal(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def foldable(rs,dims):
 if len(rs)!=6:return False
 for a,b in itertools.combinations(rs,2):
  if max(a[0],b[0])<min(a[0]+a[2],b[0]+b[2]) and max(a[1],b[1])<min(a[1]+a[3],b[1]+b[3]):return False
 frames={0:((0,0,0),(1,0,0),(0,1,0))};pending=[0]
 while pending:
  i=pending.pop();x,y,w,h=rs[i];o,u,v=frames[i];n=normal(u,v)
  for j,(X,Y,W,H) in enumerate(rs):
   if i==j:continue
   value=None
   if y==Y and h==H:
    if X==x+w:value=(add(o,scale(u,w)),scale(n,-1),v)
    elif X+W==x:value=(add(o,scale(n,-W)),n,v)
   if x==X and w==W:
    if Y==y+h:value=(add(o,scale(v,h)),u,scale(n,-1))
    elif Y+H==y:value=(add(o,scale(n,-H)),u,n)
   if value:
    if j in frames and value!=frames[j]:return False
    if j not in frames:frames[j]=value;pending.append(j)
 if len(frames)!=6:return False
 corners={};normals=set()
 for i,(o,u,v) in frames.items():
  normals.add(normal(u,v))
  for x,y in itertools.product((0,rs[i][2]),(0,rs[i][3])):
   p=add(add(o,scale(u,x)),scale(v,y));corners[p]=corners.get(p,0)+1
 return len(normals)==6 and len(corners)==8 and set(corners.values())=={3} and sorted(max(p[i] for p in corners)-min(p[i] for p in corners) for i in range(3))==sorted(dims)
def answer(q):
 g=q.get('figure',{});r=q['rule']
 if r=='net':return str(int(not foldable(g['rects'],g['dims'])))
 if r=='sectionShape':return '0'
 if r=='sectionSize':return str(int(g['solid'] in ['pyramid','cone']))
 if r in ['edges','vertices']:
  n=g['n'];lower=list(range(n));upper=list(range(n,2*n)) if g['solid']=='prism' else [n]
  links={(min(i,(i+1)%n),max(i,(i+1)%n)) for i in lower}
  if len(upper)>1:links|={(min(n+i,n+(i+1)%n),max(n+i,n+(i+1)%n)) for i in lower}
  links|={(i,n+i if len(upper)>1 else n) for i in lower}
  return str(len(links) if r=='edges' else len(lower+upper))
 if r.startswith('frame'):
  d=g['dims'];ps=list(itertools.product(*[(0,x) for x in d]));lengths=[sum(abs(x-y) for x,y in zip(a,b)) for a,b in itertools.combinations(ps,2) if sum(x!=y for x,y in zip(a,b))==1]
  return str(sum(lengths) if r=='frameLength' else lengths.count(d[0]) if r=='frameEqual' else int(len(set(d))!=1))
 if r=='wrapLength':return str(g['around'])
 if r=='wrapHeight':return str(g['height'])
 if r=='wrapValid':return str(int(not(g['width']==g['around'] and g['rectHeight']==g['height'] and g['circles']==2 and not g.get('sameSide'))))
 if r=='sphereRadius':return str(g['radius'])
 if r in ['sphereSection','sphereSize']:return '0'
 raise ValueError(r)
if __name__=='__main__':
 tasks=json.load(sys.stdin);counts={}
 for q in tasks:
  assert q['answer']==answer(q),(q['id'],q['answer'],answer(q));counts[q['rule']]=counts.get(q['rule'],0)+1
 print(json.dumps({'tasks':len(tasks),'rules':counts,'limit':'Independent numerical/structural rules; conceptual wording still requires human review.'}))
