import json,sys
def answer(q):
 g=q['figure'];m=q['meta'];r=q['rule'];v=g.get('values');i=m.get('category',0);j=m.get('series',0)
 if r=='purpose':a=1 if m['mode']=='total' else 0
 elif r=='legend':a=j
 elif r=='value':a=v[i][j]
 elif r=='intervals':a=v[i][j]//g['scale']
 elif r=='difference':a=abs(v[i][0]-v[i][1])
 elif r=='between':a=abs(v[i][j]-v[m['other']][j])
 elif r=='total':a=sum(row[j] for row in v)
 elif r=='largest':
  col=[row[j] for row in v];w=[k for k,x in enumerate(col) if x==max(col)];a=w[0] if len(w)==1 else 3
 elif r=='scale':a=next(k for k,s in enumerate([1000,10000,100000]) if max(x for row in v for x in row)<=10*s)
 elif r=='round':
  lo,rem=divmod(m['raw'],m['step']);a=(lo+(2*rem>=m['step']))*m['step']
 elif r=='notation':a=g['value']
 elif r=='record':a=1
 elif r=='orientation':a=0
 else:raise ValueError(r)
 return str(a)
if __name__=='__main__':
 qs=json.load(sys.stdin);counts={}
 for q in qs:
  assert answer(q)==q['answer'],(q['id'],answer(q),q['answer']);counts[q['rule']]=counts.get(q['rule'],0)+1
 print(json.dumps({'tasks':len(qs),'rules':counts,'limit':'Independent arithmetic and structural rules; conceptual wording still requires human review.'}))
