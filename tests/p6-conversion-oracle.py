from pathlib import Path
from fractions import Fraction as F
import json,re
r=Path(__file__).resolve().parent.parent
x=json.loads((r/'tests/p6-conversion-oracle-input.json').read_text(encoding='utf-8'))
def f(v):
    p=v.split(' ')
    return F(p[0])+F(p[1]) if len(p)==2 else F(v)
def rounded(v,dp):
    n=(v.numerator*10**dp*2+v.denominator)//(2*v.denominator)
    return f'{n//10**dp}.{n%10**dp:0{dp}d}'
for q in x['all']:
    op=q['operation'];a=q['answer']
    if op=='decimalToFraction':assert f(q['source'])==f(a),q['id']
    elif op=='fractionToDecimal':
        expected=rounded(f(q['source']),q['writtenPlaces']) if 'writtenPlaces' in q else f(q['source'])
        assert (a==expected if isinstance(expected,str) else F(a)==expected),q['id']
    elif op=='symbol':assert a==('=' if f(q['source'])==F(q['display']) else 'approx'),q['id']
    elif op=='compare':
        left,right=f(q['left']),f(q['right']);assert a==('<' if left<right else '>' if left>right else '='),q['id']
for c in x['modelCases']:
    v=F(c['n'],c['d']);assert rounded(v,c['dp'])==c['text'],c
    assert c['exact']==(F(c['text'])==v),c
def sig(q):
    if q['operation']=='compare':return ('compare',*sorted([str(f(q['left'])),str(f(q['right']))]))
    # Include a value in any conversion direction: a check should not just reverse a seen conversion.
    return ('convert',str(f(q['source'])))
def banksig(m):
    if m['type']=='compareFractions':return ('compare',*sorted([str(f(m['a'])),str(f(m['b']))]))
    return ('convert',str(f(m['value'])))
seen={sig(q) for q in x['all'] if '-fdcheck-' not in q['id']}
seen.update(banksig(q['model']) for q in x['bank'])
for row in x['presets']:
    for p in row:
        seen.add(('compare',*sorted(str(f(v)) for v in p)) if isinstance(p,list) else ('convert',str(f(p))))
matches=[q['id'] for q in x['all'] if '-fdcheck-' in q['id'] and sig(q) in seen]
assert not matches,matches
# Conservative screen for exact operands in the linked activity, manual interpretation still needed.
activity_hits=[]
for q in x['all']:
    if '-fdcheck-' not in q['id']:continue
    vals=[q['source']] if 'source'in q else [q['left'],q['right']]
    if all(v in x['activity'] for v in vals):activity_hits.append(q['id'])
result={'authoredTasks':len(x['all']),'roundingCases':len(x['modelCases']),'checks':10,'bankTasksScreened':len(x['bank']),'checkConversionOrComparisonMatches':matches,'activityLiteralCandidates':activity_hits,'limits':'Exact rational source/operation screen; does not establish personal non-exposure or detect every paraphrase. Classroom and independent human reviews pending.'}
(r/'planning/p6-conversion-independent-evidence.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
print(json.dumps(result))
