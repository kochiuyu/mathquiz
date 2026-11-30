from pathlib import Path
from fractions import Fraction as F
import json
R=Path(__file__).resolve().parent.parent
x=json.loads((R/'tests/p6-percent-oracle-input.json').read_text('utf8'))
def f(v):
 p=v.split(' ');return F(p[0])+F(p[1]) if len(p)==2 else F(v)
for q in x['all']:
 op=q['operation']
 if op in ['pctDecimal','pctFraction']:assert f(q['answer'])==f(q['source'])/100,q['id']
 elif op in ['decimalPct','fractionPct']:assert f(q['answer'])==f(q['source'])*100,q['id']
 elif op=='grid':assert int(q['answer'])==q['grid']['shaded']==(100-q['shown'] if q['unshaded'] else q['shown']),q['id']
 elif op=='reference':assert q['answer']=='whole' and q['whole']*F(str(q['percent']))/100>=0
 else:assert q['operation']=='meaning' and q['answer'] in [o[0] for o in q['options']]
for c in x['modelCases']:
 expected=f(c['source'])/100
 assert f(c['fraction'])==F(c['decimal'])==expected,c
 assert F(c['back'])==f(c['source']),c
def sig(q):
 if q['operation']=='reference':return ('reference',q['whole'],str(q['percent']))
 if q['operation']=='meaning':return ('meaning',q['tag'])
 if q['operation']=='grid':return ('percent',str(q['grid']['shaded']))
 return ('percent',str(f(q['source']) if q['operation'].startswith('pct') else f(q['source'])*100))
seen={sig(q) for q in x['all'] if '-pccheck-' not in q['id']}
for q in x['bank']:
 m=q['model']
 seen.add(('reference',m['whole'],str(f(m['percent']))) if m['type']=='percentMeaning' else ('percent',str(f(m['percent']))))
for row in x['presets']:
 for p in row:
  if isinstance(p,dict):seen.add(('percent',str(F(p['part']*100,p['whole']))))
  else:seen.add(('percent',str(f(p))))
matches=[q['id'] for q in x['all'] if '-pccheck-' in q['id'] and sig(q) in seen]
assert not matches,matches
activityCandidates=[]
for q in x['all']:
 if '-pccheck-' not in q['id']:continue
 if q['operation'] in ['pctDecimal','decimalPct','pctFraction','fractionPct'] and q['source'] in x['activity']:activityCandidates.append(q['id'])
result={'authoredTaskContracts':len(x['all']),'independentNumericalTasks':sum(q['operation'] not in ['reference','meaning'] for q in x['all']),'meaningTasksReviewed':sum(q['operation'] in ['reference','meaning'] for q in x['all']),'modelConversions':len(x['modelCases']),'checks':10,'bankTasksScreened':len(x['bank']),'fixedSourceMatches':matches,'activityLiteralCandidates':activityCandidates,'limitations':'Exact value and fixed-context screen only. The blank grid can produce any 0–100% pattern. Personal non-exposure and all paraphrases are not certified. Classroom and independent human reviews pending.'}
(R/'planning/p6-percent-independent-evidence.json').write_text(json.dumps(result,indent=2),encoding='utf8');print(json.dumps(result))
