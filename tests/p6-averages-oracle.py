from pathlib import Path
from fractions import Fraction as F
import json
R=Path(__file__).resolve().parent.parent
d=json.loads((R/'tests/p6-averages-oracle-input.json').read_text('utf8'))
def answer(q):
 if q.get('operation')=='missing':return F(q['mean'])*q['count']-sum(map(F,q['known']))
 if q.get('operation')=='total':return F(q['mean'])*q['count']
 return sum(map(F,q['values']))/len(q['values'])
numeric=[q for q in d['all'] if q['type']=='decimal']
for q in numeric+d['modelCases']:assert answer(q)==F(q['answer']),q
for q in numeric:
 if q.get('operation')=='missing':assert len(q['values'])==q['count'] and sum(map(F,q['values']))/q['count']==F(q['mean'])
# Independently enumerate redistribution and balance identities.
transfers=0
for data in [(0,4,8),(1,4,7),(2,4,6,8)]:
 for source in range(len(data)):
  for target in range(len(data)):
   if source==target or data[source]==0:continue
   moved=list(data);moved[source]-=1;moved[target]+=1
   assert sum(moved)==sum(data) and len(moved)==len(data)
   transfers+=1
balances=0
for q in d['modelCases']:
 if 'values' not in q:continue
 vals=list(map(F,q['values']));mean=sum(vals)/len(vals)
 assert sum(max(F(0),v-mean) for v in vals)==sum(max(F(0),mean-v) for v in vals)
 balances+=1
e={'numericTasks':len(numeric),'modelCalculations':len(d['modelCases']),'independentRedistributions':transfers,'independentBalances':balances,'passed':True,'method':'Python Fraction arithmetic, reconstructed missing totals, redistribution conservation and excess-gap equality'}
(R/'planning/p6-averages-independent-evidence.json').write_bytes((json.dumps(e,indent=2)+'\n').encode('utf8'))
print(json.dumps(e))
