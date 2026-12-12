// Run with node tests/pupil-flow-static.cjs from a checkout of MathQuiz.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const packs = require('../tools/audit-question-support.cjs');
const read = name => fs.readFileSync(path.resolve(__dirname,'..',name),'utf8');
const data = new Map();
const ctx = {
  URLSearchParams, location:{search:''}, addEventListener(){},
  localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)},
  document:{querySelectorAll:()=>[],addEventListener(){},createElement:()=>({content:{querySelectorAll:()=>[]}})}
};
ctx.window=ctx;
for (const file of ['learner-catalog.js','pupil-navigation.js','worked-models.js','question-support.js']) {
  vm.runInNewContext(read(file),ctx,{filename:file});
}
const W=ctx.MathQuizQuestionSupport, M=ctx.MathQuizWorkedModels, N=ctx.MathQuizPupilNav;
const stable=x=>Array.isArray(x)?Array.from(x,stable):x&&typeof x==='object'?
  Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;
const key=({id,...question})=>JSON.stringify(stable(question));
let lessons=0,practice=0,changed=0,duplicates=0,expanded=0,positions=0;
for (const pack of packs) for(const l of pack.lessons) {
  lessons++;
  const q=l.together[0],items=['easy','normal','difficult'].flatMap(stage=>l.practice?.[stage]||l[stage]);
  practice+=items.length;
  const repeats=items.filter(v=>key(v)===key(q)).length;
  if(repeats){changed++;duplicates+=repeats;}
  const solution=M.solution(l,q,false);
  if(solution){expanded++;assert.equal(pack.grade,2);assert(['number','parts'].includes(q.type));}
  for (const zh of [false,true]){
    const fresh=M.model(l.id,zh);
    assert.equal(!!fresh,repeats>0,l.id);
    const html=W.example(l,q,'',zh,false);
    assert(!/undefined|NaN|\[object Object\]/.test(html),l.id);
    if(repeats){
      assert(fresh.steps.length>=2&&fresh.answer&&fresh.text);
      assert(items.every(v=>W.prompt(v,zh)!==fresh.text),l.id);
      assert(html.includes(fresh.text),l.id);
      assert(!W.example(l,q,'',zh,true).includes(fresh.text),'Guided rehearsal changed in '+l.id);
    }
    if(solution){
      const steps=W.steps(l,q,zh);
      assert(steps.length>=2&&steps.every(s=>s&&s!==W.hint(q,zh)),l.id);
      assert(steps.some(s=>/\d/.test(s)),l.id);
      assert(html.includes(steps[0]),l.id);
    }
  }
  const ui={grade:pack.grade,topic:pack.path,slot:0};
  for(const stage of ['together','easy','normal','difficult']){
    const value=(stage==='together'?l.together:l.practice?.[stage]||l[stage])[1].id;
    const mode=ui.grade===1&&stage!=='together'?'practice':stage;
    const query='?lesson='+l.id+'&stage='+mode+'&level='+stage;
    ctx.location.search=query;
    assert.equal(N.position(ui),null,'unexpected shared position '+l.id+' '+mode);
    assert.equal(N.position(ui,value),value);
    assert.equal(N.position({...ui,slot:8}),value);
    ctx.location.search=query+'&learnTest=1';
    assert.equal(N.position(ui),null);
    positions++;
  }
  ctx.location.search='?lesson='+l.id+'&stage=check';
  assert.equal(N.position(ui,'bogus'),null);
}
assert.deepEqual([lessons,practice,changed,duplicates,expanded],[468,4212,33,35,31]);
const z=packs.find(p=>p.path==='change'&&p.grade===2).lessons.find(l=>l.id==='p2-subzeros');
const subtract=z.practice.easy[0];
assert(M.retry(z.id,subtract,'184',false).includes('tens'));
assert(M.retry(z.id,subtract,'173',true).includes('個一'));
assert(M.retry(z.id,subtract,'274',false).includes('hundreds'));
assert.equal(M.retry('p2-carry',subtract,'184',false),'');
for (const [id,expected] of [['p2-subzeros',[[5,0,0],[4,10,0],[4,9,10]]],['p2-subhundreds',[[3,5,2],[3,4,12]]]]){
  const rows=Array.from({length:3},()=>({cells:Array.from({length:4},()=>({classList:{toggle(){}}}))}));
  const board={dataset:{exchange:id},tBodies:[{rows}]};
  const vals=i=>rows[i].cells.slice(1).map(c=>c.textContent);
  const number=i=>vals(i).reduce((n,v)=>n*10+Number(v),0);
  for(let step=1;step<=expected.length+3;step++){
    M.paintBoard(board,step);
    assert.deepEqual(vals(0).map(Number),expected[Math.min(step,expected.length)-1]);
    assert.equal(number(0),id==='p2-subzeros'?500:352);
    assert.equal(vals(2).filter(v=>v==='?').length,Math.min(3,expected.length+3-step));
  }
  assert.equal(number(0)-number(1),number(2));
}
console.log({lessons,practice,changed,duplicates,expanded,positions});
