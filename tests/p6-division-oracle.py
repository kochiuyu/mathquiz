from pathlib import Path
from fractions import Fraction as F
import json,re,ast
R=Path(__file__).resolve().parent.parent
D=json.loads((R/'tests/p6-division-oracle-input.json').read_text('utf8'))
def value(t):
    if isinstance(t,str):return F(t)
    op,a,b=t;x,y=value(a),value(b)
    if op=='div':assert y>0
    return {'div':lambda:x/y,'add':lambda:x+y,'sub':lambda:x-y,'mul':lambda:x*y}[op]()
def rounding(x,p):
    scaled=x*10**p;whole=scaled.numerator//scaled.denominator
    return F(whole+(scaled-whole>=F(1,2)),10**p)
def digits(x):return len(str(x).replace('.','').lstrip('0')) or 1
def decimal(x):
    for p in range(9):
        y=x*10**p
        if y.denominator==1:
            s=str(y.numerator).zfill(p+1)
            return s[:-p]+'.'+s[-p:] if p else s
    raise ValueError(x)
def scope(t,exempt=False):
    if isinstance(t,str):return
    op,a,b=t;x,y=value(a),value(b)
    if op=='div' and not exempt:
        p=len(decimal(y).split('.')[1]) if '.' in decimal(y) else 0
        assert digits(decimal(x*10**p))<=3,(t,'dividend',decimal(x*10**p))
        assert digits(decimal(y*10**p))<=2,(t,'divisor')
    if op=='mul':assert digits(decimal(x))<=3 and digits(decimal(y))<=2 or digits(decimal(x))<=2 and digits(decimal(y))<=3,t
    scope(a);scope(b)
for q in D['all']:
    if q['type']=='fields':
        _,budget,price=q['calc'];n,left=q['answer'].split(',');assert int(n)==F(budget)//F(price);assert F(left)==F(budget)-int(n)*F(price);assert 0<=F(left)<F(price);scope(['div',budget,price])
    else:
        exact=value(q['calc']);expected=rounding(exact,q['roundPlaces']) if 'roundPlaces'in q else exact
        assert F(q['answer'])==expected,q['id'];scope(q['calc'],q.get('scaling',False))
        if 'writtenPlaces'in q:assert len(q['answer'].split('.')[1])==q['writtenPlaces']
for c in D['modelCases']:assert F(c['result'])==rounding(F(c['a'])/F(c['b']),c['p']),c
# Exposure audit compares the 14 checks to the lesson/practice arithmetic and bank operand pairs.
checks=[q for q in D['all'] if '-ddcheck-'in q['id']];prior=[q for q in D['all'] if '-ddcheck-'not in q['id']]
rows=[]
def tree(t):
    if isinstance(t,str):return str(F(t))
    return [t[0],tree(t[1]),tree(t[2])]
def expression(s):
    def walk(n):
        if isinstance(n,ast.Constant):return str(F(str(n.value)))
        if isinstance(n,ast.BinOp):return [{ast.Add:'add',ast.Sub:'sub',ast.Mult:'mul',ast.Div:'div'}[type(n.op)],walk(n.left),walk(n.right)]
        raise ValueError(type(n))
    return walk(ast.parse(s,mode='eval').body)
for q in checks:
    exact=[p['id'] for p in prior if p['calc']==q['calc']]
    bank=[]
    for p in D['exposure']['bank']:
        s=p['source'] or {}
        if q['calc'][0]=='div' and s.get('type') in ['division','roundDivision'] and F(s['a'])==F(q['calc'][1]) and F(s['b'])==F(q['calc'][2]):bank.append(p['id'])
        if q['calc'][0]=='purchase' and s.get('type')=='purchase' and F(s['budget'])==F(q['calc'][1]) and F(s['price'])==F(q['calc'][2]):bank.append(p['id'])
        if q['calc'][0] not in ['purchase','div'] and s.get('type')=='mixed' and expression(s['expression'])==tree(q['calc']):bank.append(p['id'])
    tokens=[v for v in q['calc'][1:] if isinstance(v,str)]
    activity=all(re.search(r'(?<![\d.])'+re.escape(t)+r'(?![\d.])',D['exposure']['activities']) for t in tokens) if len(tokens)==2 else False
    rows.append({'id':q['id'],'lessonMatches':exact,'bankOperandMatches':bank,'activityBroadNumberCandidate':activity})
assert all(not r['lessonMatches'] for r in rows)
out={'taskCalculations':len(D['all']),'modelRoundingCalculations':len(D['modelCases']),'scope':'All authored operations checked against exact fractions and general digit bounds; power-of-ten scaling exempt.','bankQuestions':len(D['exposure']['bank']),'checks':rows,'limits':'The activity number screen is broad co-occurrence, not proof of duplicate demand. No claim of personal unseen exposure.'}
(R/'planning/p6-division-independent-evidence.json').write_bytes((json.dumps(out,indent=2)+'\n').encode())
print(json.dumps(out))
