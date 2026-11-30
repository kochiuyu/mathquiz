from pathlib import Path
from fractions import Fraction as F
import json,re
R=Path(__file__).resolve().parent.parent;x=json.loads((R/'tests/p6-percentuse-oracle-input.json').read_text('utf8'))
def expected(q):
 b,v=F(q['base']),F(q['value']);op=q['operation'];delta=b*v/100
 if op=='relation':return [v/b*100]
 if op=='amount':return [delta]
 return [delta,b+delta if op=='increase' else b-delta]
for q in x['all']:assert list(map(F,q['answer'].split(',')))==expected(q),q['id']
for q in x['modelCases']:
 e=expected(q)
 if q['operation']=='relation':assert F(q['percent'])==e[0]
 else:assert F(q['change'])==e[0] and F(q['total'])==e[-1],q
def sig(q):return (q['operation'],F(q['base']),F(q['value']))
seen={sig(q) for q in x['all'] if '-pucheck-' not in q['id']}
seen.update(sig(q) for row in x['presets'] for q in row)
legacy=0
for q in x['bank']:
 m=q['meta']['source'].get('numberModel6')
 if m:
  op={'percentRelation':'relation','percentQuantity':'amount','percentChange':'increase' if m.get('increase') else 'decrease'}[m['type']];seen.add((op,F(m['whole']),F(m.get('part',m.get('percent')))))
 else:
  # This inherited family compares the selected pupil count with its class total.
  p=q['meta']['source']['prompt'][0];match=re.search(r'Of (\d+) pupils, (\d+) chose',p);assert match,p
  seen.add(('relation',F(match[1]),F(match[2])));legacy+=1
checks=[q for q in x['all'] if '-pucheck-' in q['id']];matches=[q['id'] for q in checks if sig(q) in seen];assert not matches,matches
literal=[q['id'] for q in checks if re.search(r'(?<![\d.])'+re.escape(q['base'])+r'(?![\d.])',x['activity']) and re.search(r'(?<![\d.])'+re.escape(q['value'])+r'(?![\d.])',x['activity'])]
result={'numericalTasks':len(x['all']),'modelCases':len(x['modelCases']),'freshChecks':len(checks),'bankTasksScreened':len(x['bank']),'legacyBankTasksParsed':legacy,'fixedOperandMatches':matches,'activityOperandCandidates':literal,'limits':'Operand/type screen includes teaching tasks, fixed models and all 6N4 bank tasks. User-entered bars can reproduce any values; personal non-exposure and all paraphrases are not certified. Human review and classroom trials remain pending.'}
(R/'planning/p6-percentuse-independent-evidence.json').write_text(json.dumps(result,indent=2),encoding='utf8');print(json.dumps(result))
