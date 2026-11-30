/* Operand/response candidate screen. Read alongside novelty.json; not a proof of unseen exposure. */
const fs=require('fs'),path=require('path'),vm=require('vm'),R=path.resolve(__dirname,'..');
const names=['learn','unlike','product','decimalproduct','quotient','letters','equations','area','volume','circles','solids','bars'];
const guide=names.flatMap(n=>{const c={window:{},URLSearchParams,location:{search:''}};vm.runInNewContext(fs.readFileSync(path.join(R,`p5-${n}-data.js`),'utf8'),c);const d=Object.values(c.window).find(v=>v.lessons);return [...d.lessons.flatMap(l=>['together','easy','normal','difficult'].flatMap(s=>l[s])),...d.checks].map(q=>({file:`p5-${n}-data.js`,q}));});
const rows=[...guide,...require('../p5-skill-data.js').questions.map(q=>({file:'p5-skill-data.js',q}))],en=q=>(q.prompt?.[0]||'').normalize('NFKC').replace(/,/g,''),all=q=>JSON.stringify(q).normalize('NFKC').replace(/\s+/g,''),has=(s,parts)=>parts.every(p=>p.test(s)),sizes=x=>!x||typeof x!=='object'?[]:[...(Array.isArray(x.size)?[x.size.slice().sort((a,b)=>a-b).join(',')]:[]),...Object.values(x).flatMap(sizes)];
const probes={
 a1:q=>en(q).includes('79999980'),a2:q=>has(en(q),[/36/,/24/,/17/,/19/]),
 b1:q=>has(en(q),[/5\/8/,/7\/12/]),b2:q=>has(en(q),[/(?:2 1\/6|13\/6)/,/3\/4/,/5\/8/]),
 c1:q=>has(en(q),[/4\/7/,/5\/6/]),c2:q=>has(en(q),[/(?:1 3\/5|8\/5)/,/3\/4/,/5\/6/]),
 d1:q=>has(en(q),[/6\.37/,/100/]),d2:q=>has(en(q),[/3\.27/,/1\.6/]),
 e1:q=>has(en(q),[/(?:3 3\/4|15\/4)/,/2\/7/]),e2:q=>has(en(q),[/3\/4/,/\b21\b/,/5\/6/]),
 f1:q=>/(?:6\*?x\+11|11\+6\*?x)/.test(all(q)),f2:q=>/(?:5\*?x\+9=44|44=5\*?x\+9)/.test(all(q)),
 g1:q=>has(en(q),[/\b13\b/,/\b7\b/,/height|base|area/i]),g2:q=>has(en(q),[/\b13\b/,/\b21\b/,/\b9\b/,/area/i]),
 h1:q=>sizes(q.figure||q.visual).includes('4,5,7')||has(en(q),[/\b7\b/,/\b4\b/,/\b5\b/,/cube|layer|volume/i]),
 h2:q=>{const s=sizes(q.figure||q.visual);return s.includes('3,5,8')&&s.includes('2,3,4')||has(en(q),[/8\s*[×x]\s*5\s*[×x]\s*3/,/3\s*[×x]\s*2\s*[×x]\s*4/]);},
 i1:q=>has(en(q),[/\b17\b/,/diameter|compass/i]),i2:q=>has(en(q),[/\b15\b/,/\b8\b/,/\b6\b/,/cut|section/i]),
 j1:q=>has(all(q),[/120000/,/180000/,/80000/,/140000/,/160000/,/100000/]),j2:q=>has(all(q),[/24400/,/24600/])
};
const results=Object.entries(probes).map(([id,probe])=>({id,candidates:rows.filter(r=>probe(r.q)).map(r=>({file:r.file,id:r.q.id,prompt:en(r.q),figure:r.q.figure||r.q.visual||null}))}));
const result={scope:{guidedPracticeAndChecks:guide.length,bank:rows.length-guide.length},method:'Exact fraction operands, contextual algebra relations, dimension sets and chart counts narrow the broad number co-occurrence screen. Every result is a candidate, not an automatic duplicate verdict.',items:results,limits:'The full bilingual task, figure, response demands and activity/model overlap decisions are documented in the release. Variable teacher-selected model inputs may reproduce quantities. Personal exposure cannot be established.'};
fs.writeFileSync(path.join(R,'planning/p5-review-demand-screen.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
