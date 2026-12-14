/* A return bookmark only. Native learning and badge records are never read or written. */
(()=>{'use strict';
const slot=x=>/^[0123456789]$/.test(String(x))?Number(x):null,year=x=>/^[1-6]$/.test(String(x))?Number(x):null;
const legacyKey=()=>new URLSearchParams(location.search).get('learnTest')==='1'?'mathquiz-pupil-navigation-test-v1':'mathquiz-pupil-navigation-v1';
function valid(g,v){const topic=window.MathQuizLearnerCatalog?.[g]?.find(t=>t.id===v?.topic);if(!topic?.lessons.some(l=>l.id===v?.lesson))return null;const stages=g===1?['learn','together','practice']:['learn','together','easy','normal','difficult'];if(!stages.includes(v.stage))return null;return{topic:topic.id,lesson:v.lesson,stage:v.stage,level:['easy','normal','difficult'].includes(v.level)?v.level:'easy',...(g===2&&topic.id==='facts'&&/^(?:[0-9]|10)$/.test(String(v.row))?{row:String(v.row)}:{})};}
const key=()=>legacyKey()+'-shared';
function read(){
 let raw;
 try{raw=JSON.parse(localStorage.getItem(key())||localStorage.getItem(legacyKey())||'null');}catch{}
 const active=slot(raw?.active)??0;
 const legacy=raw?.pupils;
 const order=[active,...[0,1,2,3,4,5,6,7,8,9].filter(i=>i!==active)];
 const data={version:1,known:raw?.version===1&&slot(raw?.active)!==null,active,year:year(raw?.year??legacy?.[active]?.year)||1,years:{}};
 for(let g=1;g<=6;g++){
  const bookmark=valid(g,raw?.years?.[g])||order.map(i=>valid(g,legacy?.[i]?.years?.[g])).find(Boolean);
  if(bookmark)data.years[g]=bookmark;
 }
 return data;
}
function write(data){try{localStorage.setItem(key(),JSON.stringify(data));return true;}catch(e){return false;}}
function select(i,g){if(slot(i)===null||year(g)===null)return false;const d=read();d.active=Number(i);d.year=Number(g);return write(d);}
function capture(ui){if(!ui||ui.bank||ui.review)return false;const p=new URLSearchParams(location.search),g=year(ui.grade),i=slot(ui.slot),v=g&&valid(g,{topic:ui.topic,lesson:p.get('lesson'),stage:p.get('stage')||'learn',level:p.get('level')||p.get('stage'),row:p.get('row')});if(i===null||!v)return false;const d=read();d.active=i;d.year=g;d.years[g]=v;return write(d);}
function destination(i,g,lang='en',extra={}){if(slot(i)===null||year(g)===null)return null;const topics=window.MathQuizLearnerCatalog?.[g],saved=read().years[g];if(!topics?.[0]?.lessons?.[0])return null;const v=saved||{topic:topics[0].id,lesson:topics[0].lessons[0].id,stage:'learn',level:'easy'},q={lang:lang==='zh'?'zh':'en',learner:String(i),path:v.topic,lesson:v.lesson,stage:v.stage,...(v.row!==undefined?{row:v.row}:{}),...(g===1&&v.stage==='practice'?{level:v.level}:{}),...(extra.learnTest?{learnTest:'1'}:{}),...(extra.badgeTest?{badgeTest:'1'}:{})};return{href:(g===1?'learn.html':`p${g}-learn.html`)+'?'+new URLSearchParams(q),saved:!!saved,title:topics.find(t=>t.id===v.topic).lessons.find(l=>l.id===v.lesson).title};}
// Remember a question by its stable ID, shared by all buddies just like the lesson.
// Keep positions separate from marks, attempts and the existing per-year bookmark.
function positionKey(ui){
 if(!ui||ui.bank||ui.review)return null;
 const p=new URLSearchParams(location.search),g=year(ui.grade);
 const route=g&&valid(g,{topic:ui.topic,lesson:p.get('lesson'),stage:p.get('stage'),level:p.get('level'),row:p.get('row')});
 if(!route||route.stage==='learn')return null;
 return [key(),'question',g,route.topic,route.lesson,route.stage,
  route.stage==='practice'?route.level:'',route.row??''].join(':');
}
function position(ui,question){
 const k=positionKey(ui);
 if(!k)return null;
 try{
  if(question!==undefined){
   if(!question)return null;
   localStorage.setItem(k,question);
   return question;
  }
  return localStorage.getItem(k);
 }catch{return null;}
}
let printed=[];addEventListener('beforeprint',()=>{printed=[...document.querySelectorAll('.mq-home-topic-choice:not([open]),.mq-other-lessons:not([open])')];printed.forEach(d=>d.open=true);});addEventListener('afterprint',()=>{printed.forEach(d=>d.open=false);printed=[];});
window.MathQuizPupilNav={read,select,capture,destination,key,position};
})();
