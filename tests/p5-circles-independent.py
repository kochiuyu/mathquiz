import json,sys
from decimal import Decimal
qs=json.load(sys.stdin);n=0;g=0
for q in qs:
 if q['type']=='length':
  v=Decimal(q['given']);rule=q['rule'];want=v*2 if rule=='diameter' else v/2 if rule in ['radius','openingDiameter'] else v
  assert Decimal(q['answer'])==want,q['id'];n+=1
 elif q['rule']=='centre':assert int(q['answer'])==q['figure']['centreIndex'];g+=1
 elif q['rule']=='distance':assert q['figure']['distances'][int(q['answer'])]==q['figure']['radius'];g+=1
 elif q['rule']=='identify':assert int(q['answer'])==['radius','diameter','boundary','chord'].index(q['figure']['highlight']);g+=1
 elif q['rule']=='longest':assert q['answer']=='0' and 0<q['figure']['offset']<1;g+=1
print(json.dumps({'tasks':len(qs),'lengths':n,'geometricChoices':g,'conceptualAuthorReview':len(qs)-n-g}))
