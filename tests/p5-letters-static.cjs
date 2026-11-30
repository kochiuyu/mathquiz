const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),cp=require('child_process'),root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),ctx={URLSearchParams,location:{search:'?path=letters'}};ctx.window=ctx;vm.createContext(ctx);for(const p of ['algebra5.js','p5-letters-data.js','p5-letters-store.js'])vm.runInContext(read(p),ctx);const D=ctx.MathQuizP5LettersData,S=ctx.MathQuizP5LettersStore,M=require(path.join(root,'p5-letters-models.js')),all=[...D.lessons.flatMap(l=>['together','easy','normal','difficult'].flatMap(s=>l[s])),...D.checks],cases=[],test=(name,fn)=>{try{fn();cases.push({name,pass:true})}catch(e){cases.push({name,pass:false,error:e.stack})}},mem=()=>{const m=new Map();return {m,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}};
test('Four lessons 36 practice eight guided eight checks two objectives',()=>{assert.equal(D.lessons.length,4);assert.equal(all.length,52);assert.equal(new Set(all.map(q=>q.id)).size,52);assert.deepEqual([...new Set(all.map(q=>q.objective))].sort(),['5A1.1','5A1.2']);for(const l of D.lessons){assert.equal(l.together.length,2);for(const st of ['easy','normal','difficult'])assert.equal(l[st].length,3);}});
test('Independent rational AST and story operations',()=>{const oracle=String.raw`
import ast,re,json,sys
from fractions import Fraction as F
rows=json.load(sys.stdin)
def calc(s,v,x):
 s=re.sub(r'(\d)([xnk])',r'\1*\2',s)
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
count=0
for q in rows:
 if q['type']=='expression':
  v=q['variable'];r=q['relation'];kind,a,*rest=r;en=q['prompt'][0]
  assert v in en and str(rest[0] if kind=='perimeter' else a) in en, q['id']
  for x in ([a,a+1,a+12] if kind=='remove' else [0,1,min(12,a)] if kind=='capacity' else [0,6,12]):
   expected={'add':lambda:F(x+a),'remove':lambda:F(x-a),'capacity':lambda:F(a-x),'times':lambda:F(x*a),'divide':lambda:F(x,a),'cost':lambda:F(a*x+rest[0]),'shareadd':lambda:F(x,a)+rest[0],'perimeter':lambda:F(2*x+2*rest[0])}[kind]()
   assert calc(q['answer'],v,x)==expected,q['id']
   count+=1
 elif q.get('meaning'): assert q['answer']==str(q['meaning'][1])
print(json.dumps({'evaluations':count,'tasks':len(rows)}))
`;const p=cp.spawnSync(process.env.MATHQUIZ_PYTHON||'python',['-c',oracle],{input:JSON.stringify(all),encoding:'utf8'});assert.equal(p.status,0,p.stderr);assert(JSON.parse(p.stdout).evaluations>100);});
test('All official notation equivalents accepted exactly',()=>{for(const v of ['x','n','k'])for(let n=2;n<=8;n++){const q={type:'expression',variable:v,answer:n+v};for(const a of [n+'*'+v,v+' × '+n,Array(n).fill(v).join('+'),n+'('+v+')'])assert(S.correct(q,a),a);assert(!S.correct(q,v+'+'+n));const d={...q,answer:v+'/'+n};for(const a of [v+'÷'+n,'(1/'+n+')*'+v,v+'*(1/'+n+')'])assert(S.correct(d,a),a);assert(!S.correct(d,n+'/'+v));}});
test('Expression equivalence is not a single substituted value',()=>{const q={type:'expression',variable:'x',answer:'3x+2'};assert(S.correct(q,'x+x+x+2'));assert(S.correct(q,'2+3*x'));assert(!S.correct(q,'2x+8'),'coincides only at x=6');assert(!S.correct(q,'20'),'numeric result at x=6 is not an expression');assert(!S.correct(q,'3x+2=20'));assert(!S.correct({...q,answer:'18-x'},'x-18'));assert(!S.correct({...q,answer:'x/3+2'},'x/(3+2)'));});
test('Fullwidth notation normalizes consistently',()=>{const q={type:'expression',variable:'x',answer:'3x'};assert(S.correct(q,'３ｘ'));assert(S.correct(q,'ｘ＋ｘ＋ｘ'));assert(S.correct({...q,answer:'x/3'},'（１／３）＊ｘ'));assert.equal(S.canonical(q,' 3*x '),'3*x');});
test('Bounded parser rejects unsafe malformed and out of scope syntax',()=>{const q={type:'expression',variable:'x'};for(const bad of ['', 'x=4','x+y','n+1','x*x','x^2','x**2','1/x','x/0','x/(3-3)','Math.random()','<script>','x;1','x'.repeat(81),'((((x))))','1000000*x','x+','2.5x'])assert.equal(S.canonical(q,bad),null,bad);assert(!/\beval\s*\(|new Function/.test(read('algebra5.js')));});
test('Authored answer types and one unknown stay within 5A1',()=>{for(const q of all){assert(S.correct(q,q.answer),q.id);assert(['choice','number','expression'].includes(q.type));if(q.type==='expression'){assert(['x','n','k'].includes(q.variable));assert(!q.answer.includes('='));assert(!/\^|\*\*/.test(q.answer));assert.equal(new Set(q.answer.match(/[a-z]/g)).size,1);}assert(!q.prompt[0].includes('Solve'));}});
test('Models explain values with two trials and correct operations',()=>{const expect=[[x=>x,x=>x,x=>x],[x=>x+4,x=>x-4,x=>18-x],[x=>3*x,x=>x/3],[x=>3*x+2,x=>x/3+2,x=>2*x+8]];for(let m=0;m<4;m++)for(let i=0;i<M.demos[m].length;i++)for(const x of [0,6,12,18])assert.equal(M.result(m,i,x),expect[m][i](x));const c={T:(a,b)=>a,E:x=>String(x)},s=S.create(mem());for(const l of D.lessons){const h=M.render(l,s,c);assert(h.includes('letters-value'));assert(h.includes('letters-next'));assert(h.includes('letters-work'));}});
test('First answers one retry and first notebook record retained',()=>{const s=S.create(mem()),id=D.lessons[1].easy[0].id;assert(s.attempt(id,'first',{answer:'x-5'}));assert(!s.attempt(id,'first',{answer:'x+5'}));assert(s.attempt(id,'retry',{answer:'5+x'}));assert(!s.attempt(id,'retry',{answer:'x+5'}));assert.equal(s.state.attempts[id].first.answer,'x-5');assert(s.work(S.ids[0],{steps:'first'}));assert(s.work(S.ids[0],{steps:'revision'}));assert(!s.work(S.ids[0],{steps:'third'}));});
test('Actual observation and original inquiry prediction remain distinct',()=>{const s=S.create(mem()),id=S.ids[0],o={status:'independent',date:'2026-11-30',task:'hidden counters',words:'number in bag',help:'none'};assert(!s.observe(id,{...o,date:'2026-02-30'}));assert(s.observe(id,o));assert(s.observe(id,{...o,words:'later'}));assert.equal(s.state.notes[id].first.words,'number in bag');assert(s.predict({question:'3x and x+3',prediction:'same',plan:'counters'}));assert(!s.predict({question:'new',prediction:'new',plan:'new'}));assert(s.investigate({trials:'0,2,5',explanation:'different'}));assert.equal(s.state.inquiry.prediction,'same');});
test('Three pupils earlier topics stale writes and resets isolated',()=>{const m=mem(),a=S.create(m),b=S.create(m);for(const p of ['numbers','unlike','product','decimalproduct','quotient'])m.setItem('mathquiz-p5-guided-v1-'+p+'-0','unchanged');assert(a.mark(S.ids[0]));assert(!b.mark(S.ids[1]));assert(!b.reset());for(const slot of [1,2])assert(S.create(m,slot).mark(S.ids[slot]));assert(a.reset());for(const slot of [1,2])assert(S.create(m,slot).state.seen[S.ids[slot]]);for(const p of ['numbers','unlike','product','decimalproduct','quotient'])assert.equal(m.getItem('mathquiz-p5-guided-v1-'+p+'-0'),'unchanged');});
test('Damaged future oversized records and concurrent repair protected',()=>{for(const raw of ['{bad','{"version":2}','x'.repeat(S.MAX+1)]){const m=mem(),key=S.create(m).key;m.setItem(key,raw);const old=S.create(m),repair=S.create(m);assert(old.invalid);assert(!old.mark(S.ids[0]));assert.equal(m.getItem(key),raw);assert(repair.reset());assert(repair.mark(S.ids[1]));assert(!old.reset());}});
test('Blocked and quota storage keeps temporary work with notice',()=>{for(const fail of ['read','write']){const s=S.create({getItem(){if(fail==='read')throw Error('blocked');return null},setItem(){throw Error('quota')}});assert(s.mark(S.ids[0]));assert(s.volatile);assert.equal(s.notice,'unavailable');}});
test('Checks have distinct authored prompts and numbers',()=>{const prior=all.filter(q=>!D.checks.includes(q));for(const q of D.checks)assert(!prior.some(p=>p.prompt[0]===q.prompt[0]),q.id);});
test('Traditional Chinese pupil text and short core teaching preserved',()=>{for(const q of all){assert(q.prompt.every(Boolean));assert(/[\u3400-\u9fff]/.test(q.feedback[1]));assert(!/\?{2,}/.test(q.prompt.join('')+q.feedback.join('')));}for(const l of D.lessons)assert(l.teach[0][0].length<110);});
test('Current scripts parse and letters catalog topic matches lessons',()=>{for(const p of ['p5-learn.js','p5-letters-data.js','p5-letters-store.js','p5-letters-models.js','learner-catalog.js'])new vm.Script(read(p));const txt=read('learner-catalog.js'),catalog=JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1));assert.equal(catalog['5'].length,11);assert.deepEqual(catalog['5'].find(t=>t.id==='letters').lessons.map(l=>l.id),Array.from(S.ids));assert(read('p5-learn-store.js').includes("if(path==='letters')return root.MathQuizP5LettersStore"));});
const output={cases,passed:cases.filter(x=>x.pass).length,failed:cases.filter(x=>!x.pass)};console.log(JSON.stringify(output,null,2));if(output.failed.length)process.exitCode=1;
