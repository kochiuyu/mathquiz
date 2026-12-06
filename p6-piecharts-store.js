((root)=>{'use strict';
const ids=["p6-piewhole", "p6-piepercent", "p6-pieangle", "p6-piecompare", "p6-pielimits"],stages=['map','learn','together','easy','normal','difficult','check','investigate'],statuses=['unobserved','independent','prompted','notyet'],MAX=262144;
const text=x=>typeof x==='string'?x.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g,'').slice(0,1200):'',obj=x=>x&&typeof x==='object'&&!Array.isArray(x),fields=(v,keys)=>Object.fromEntries(keys.map(k=>[k,text(v?.[k])])),full=(v,keys)=>obj(v)&&keys.every(k=>text(v[k]).trim()),date=x=>/^\d{4}-\d{2}-\d{2}$/.test(x)&&+x.slice(0,4)>=1900&&+x.slice(0,4)<2200&&!isNaN(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
const normalize=x=>String(x??'').normalize('NFKC').trim();
const decimal=x=>{const v=normalize(x);if(!/^\d{1,10}(?:\.\d{1,6})?$/.test(v))return null;const parts=v.split('.'),places=(parts[1]||'').length,n=BigInt(parts.join('')),d=10n**BigInt(places);if(n>1000000000n*d)return null;return {n,d,places,text:String(BigInt(parts[0]))+(places?'.'+parts[1]:'')};};
const number=x=>{const v=normalize(x);return /^\d{1,5}$/.test(v)&&+v<=10000?String(+v):null;};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fraction=x=>{const v=normalize(x);let m=v.match(/^(?:(\d{1,6})\s+)?(\d{1,6})\/(\d{1,6})$/);if(!m){if(!/^\d{1,6}$/.test(v))return null;return {n:BigInt(v),d:1n,reduced:true,text:String(+v)};}const w=BigInt(m[1]||0),n=BigInt(m[2]),d=BigInt(m[3]);if(d===0n||m[1]!==undefined&&n>=d)return null;return {n:w*d+n,d,reduced:gcd(n,d)===1n,text:(m[1]!==undefined?String(w)+' ':'')+String(n)+'/'+String(d)};};
const value=x=>fraction(x)||decimal(x);
const clock24=x=>{const m=normalize(x).match(/^(\d{2}):(\d{2})$/);return m&&+m[1]<24&&+m[2]<60?m[1]+':'+m[2]:null;};
const parts=x=>Array.isArray(x)&&x.length===2&&x.every(v=>/^\d{1,2}$/.test(normalize(v)))&&+normalize(x[0])<=48&&+normalize(x[1])<60?x.map(v=>String(+normalize(v))).join(','):null;
const basic=(q,raw)=>q.type==='choice'?(q.options.some(o=>o[0]===raw)?raw:null):q.type==='clock24'?clock24(raw):q.type==='value'?(value(raw)?.text??null):q.type==='decimal'?(decimal(raw)?.text??null):q.type==='fraction'?(fraction(raw)?.text??null):number(raw);
const same=(q,raw)=>{const parse=q.type==='value'?value:q.type==='fraction'?fraction:decimal,a=parse(raw),b=parse(q.answer);return !!a&&!!b&&a.n*b.d===b.n*a.d;};
const scalarCorrect=(q,raw)=>q.type==='value'?same(q,raw):q.type==='fraction'?same(q,raw)&&fraction(raw).reduced:q.type==='decimal'?same(q,raw)&&(q.writtenPlaces===undefined||decimal(raw).places===q.writtenPlaces):basic(q,raw)!==null&&basic(q,raw)===q.answer;
const canonical=(q,raw)=>q.type==='fields'?parts(raw):basic(q,raw);
const correct=(q,raw)=>q.type==='fields'?parts(String(raw).split(','))===q.answer:scalarCorrect(q,raw);
const tasks=()=>{const d=root.MathQuizP6PieChartsData;return d?[...d.lessons.flatMap(l=>['together','easy','normal','difficult'].flatMap(k=>l[k])),...d.checks]:[];};
const taskID=k=>/^p6-picheck-([1-9]|10)$/.test(k)||ids.some(id=>new RegExp('^'+id+'-(together-[12]|(easy|normal|difficult)-[123])$').test(k));
const response=v=>fields(v,['answer','reason','help']),obs=v=>fields(v,['status','date','task','words','help']);
const observed=v=>obj(v)&&statuses.includes(v.status)&&(v.status==='unobserved'||date(v.date)&&full(v,['task','words','help']));
const empty=()=>({version:1,revision:0,cursor:{lesson:ids[0],stage:'learn'},seen:{},attempts:{},notes:{},inquiry:{},estimates:{},work:{}});
function clean(x){if(!obj(x)||x.version!==1||!Number.isSafeInteger(x.revision)||x.revision<0||!['cursor','seen','attempts','notes','inquiry','estimates','work'].every(k=>obj(x[k])))throw Error('format');const s=empty();s.revision=x.revision;if(ids.includes(x.cursor.lesson)&&stages.includes(x.cursor.stage))s.cursor={lesson:x.cursor.lesson,stage:x.cursor.stage};
for(const id of ids){if(x.seen[id]===true)s.seen[id]=true;if(x.notes[id]){const v=x.notes[id];if(!observed(v)||v.first&&(!observed(v.first)||v.first.status==='unobserved'))throw Error('observation');s.notes[id]={...obs(v),...(v.first?{first:obs(v.first)}:{})};}}
for(const[k,v]of Object.entries(x.attempts)){if(!taskID(k))continue;if(!full(v?.first,['answer'])||v.retry&&!full(v.retry,['answer']))throw Error('answer');s.attempts[k]={first:response(v.first),...(v.retry?{retry:response(v.retry)}:{})};}
if(Object.keys(x.inquiry).length){if(!full(x.inquiry,['question','prediction','plan']))throw Error('inquiry');s.inquiry=fields(x.inquiry,['question','prediction','plan','trials','notice','explanation','change','help']);}
for(const[k,v]of Object.entries(x.estimates)){if(!taskID(k)||!full(v,['guess','reason']))throw Error('estimate');s.estimates[k]=fields(v,['guess','reason','help']);}
for(const[k,v]of Object.entries(x.work)){if(!ids.includes(k)||!full(v.first,['steps']))throw Error('work');s.work[k]={first:fields(v.first,['steps','help'])};if(v.revision){if(!full(v.revision,['steps']))throw Error('work');s.work[k].revision=fields(v.revision,['steps','help']);}}
return s;}
function create(storage,slot=0,test=false,path='piecharts'){if(![0,1,2,3,4].includes(slot)||path!=='piecharts')throw Error('scope');const key='mathquiz-p6-guided-'+(test?'test-':'')+'v1-piecharts-'+slot;let state=empty(),token=null,invalid=false,volatile=false,notice='';
function read(){if(volatile)return state;let raw;try{raw=storage.getItem(key);}catch(e){volatile=true;notice='unavailable';return state;}token=raw;try{if(raw&&raw.length>MAX)throw Error('size');state=raw?clean(JSON.parse(raw)):empty();token=raw;invalid=false;notice='';}catch(e){invalid=true;notice='unreadable';}return state;}
function change(fn){if(invalid)return false;if(!volatile){let raw;try{raw=storage.getItem(key);}catch(e){notice='unavailable';return false;}if(raw!==token){notice='conflict';return false;}}const next=clean(state);if(fn(next)===false)return false;next.revision++;let checked;try{checked=clean(next);}catch(e){notice='fields';return false;}const raw=JSON.stringify(checked);if(raw.length>MAX){notice='full';return false;}state=checked;if(volatile){notice='unavailable';return true;}try{storage.setItem(key,raw);token=raw;notice='';}catch(e){volatile=true;notice='unavailable';}return true;}
const cursor=(s,c)=>{if(c&&ids.includes(c.lesson)&&stages.includes(c.stage))s.cursor={lesson:c.lesson,stage:c.stage};};read();
return {key,get state(){return JSON.parse(JSON.stringify(state));},get notice(){return notice;},get invalid(){return invalid;},get volatile(){return volatile;},read,
estimate(id,v,c){if(!taskID(id)||!full(v,['guess','reason']))return false;return change(s=>{if(s.estimates[id]||s.attempts[id])return false;s.estimates[id]=fields(v,['guess','reason','help']);cursor(s,c);});},
work(id,v,c){if(!ids.includes(id)||!full(v,['steps']))return false;return change(s=>{const a=s.work[id];if(a?.revision)return false;s.work[id]={...a,[a?'revision':'first']:fields(v,['steps','help'])};cursor(s,c);});},
attempt(id,kind,v,c){const q=tasks().find(q=>q.id===id);if(!q||q.estimate&&!state.estimates[id]||q.requiredReason&&!text(v.reason).trim()||!taskID(id)||!['first','retry'].includes(kind)||!full(v,['answer']))return false;return change(s=>{const a=s.attempts[id];if(kind==='first'&&a||kind==='retry'&&(!a||a.retry))return false;s.attempts[id]={...a,[kind]:response(v)};cursor(s,c);});},
mark(id,c){if(!ids.includes(id))return false;return change(s=>{s.seen[id]=true;cursor(s,c);});},
observe(id,v,c){if(!ids.includes(id)||!observed(v))return false;return change(s=>{const first=s.notes[id]?.first||(v.status!=='unobserved'?obs(v):null);s.notes[id]={...obs(v),...(first?{first}:{})};cursor(s,c);});},
predict(v,c){if(!full(v,['question','prediction','plan']))return false;return change(s=>{if(s.inquiry.prediction)return false;s.inquiry=fields(v,['question','prediction','plan']);cursor(s,c);});},
investigate(v,c){return change(s=>{if(!s.inquiry.prediction)return false;for(const k of ['trials','notice','explanation','change','help'])s.inquiry[k]=text(v[k]);cursor(s,c);});},
reset(){if(!volatile){try{if(storage.getItem(key)!==token){notice='conflict';return false;}}catch(e){notice='unavailable';return false;}}state=empty();invalid=false;try{const raw=JSON.stringify(state);storage.setItem(key,raw);token=raw;volatile=false;notice='';}catch(e){volatile=true;notice='unavailable';}return true;}};}
const api={create,clean,empty,text,date,MAX,ids,stages,statuses,canonical,correct,number,decimal,same,fraction,value,clock24,parts};root.MathQuizP6PieChartsStore=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
