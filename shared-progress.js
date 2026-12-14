/* Shared progress uses new keys. Legacy buddy records stay available for read-only migration. */
((root)=>{
'use strict';
const slots=[0,1,2,3,4,5,6,7,8,9],suffix='-shared';
const legacyNav=test=>'mathquiz-pupil-navigation-'+(test?'test-':'')+'v1';
const key=legacy=>legacy.replace(/-[0-8]$/,'')+suffix;
const record=v=>v&&typeof v==='object'&&!Array.isArray(v);
function parse(raw){
 if(!raw)return null;
 try{const data=JSON.parse(raw);return record(data)&&data.version===1?data:null;}catch{return null;}
}
function order(storage,test,active){
 const preferred=parse(storage.getItem(legacyNav(test)))?.active??active;
 return slots.includes(preferred)?[preferred,...slots.filter(i=>i!==preferred)]:slots;
}
function hasValue(value){
 if(record(value))return Object.values(value).some(hasValue);
 if(Array.isArray(value))return value.some(hasValue);
 return value!==undefined&&value!==null&&value!==''&&value!==false;
}
function combine(rows,choose=values=>values.find(hasValue)??values[0]){
 const fields=new Set(rows.flatMap(row=>Object.keys(row||{})));
 return Object.fromEntries([...fields].map(field=>[field,choose(rows.filter(row=>Object.hasOwn(row||{},field)).map(row=>row[field]),field)]));
}
function completion(rows){
 return combine(rows,values=>values.some(v=>v===true)||values[0]);
}
function levels(rows){
 return combine(rows,values=>({
  ...(values.find(v=>v?.done===true)||values.find(hasValue)),
  done:values.some(v=>v?.done===true)
 }));
}
function lesson(rows){
 return {...completion(rows),levels:levels(rows.map(row=>row.levels))};
}
function p1(rows){
 const profiles=rows.filter(record);
 if(!profiles.length)return {};
 const check=profiles.find(row=>row.quiz?.submitted)||profiles.find(row=>hasValue(row.quiz))||profiles[0];
 const review=profiles.find(row=>row.review?.submitted)?.review||profiles.find(row=>hasValue(row.review))?.review;
 const result=combine(profiles);
 result.quiz=check.quiz;
 result.attempt=check.attempt;
 result.review=review;
 result.lessons=combine(profiles.map(row=>row.lessons),values=>lesson(values.filter(record)));
 for(const name of ['checks','inquiries','pathCursors']){
  result[name]=combine(profiles.map(row=>row[name]),values=>values.find(v=>v?.quiz?.submitted)||values.find(hasValue));
 }
 return result;
}
function badges(rows){
 const profiles=rows.filter(record);
 const earned=new Map();
 for(const profile of profiles){
  for(const [id,entry] of Object.entries(profile.earned||{})){
   if(!record(entry))continue;
   if(!earned.has(id)||entry.at<earned.get(id).at)earned.set(id,entry);
  }
 }
 const union=name=>[...new Set(profiles.flatMap(p=>Array.isArray(p[name])?p[name]:[]))];
 return {earned:Object.fromEntries(earned),days:union('days').sort().slice(-60),seenToast:union('seenToast'),waived:union('waived').filter(id=>!earned.has(id))};
}
// Combine answer maps per question and keep whole attempts, assessments, and drafts intact.
const maps=new Set(['answers','explanations','estimates','notes','hints','seen','attempts','work','drawings','charts','sample','collection','compass','bars','measures','sessions','trials','observations','objectiveObservations','originals','reasonReviews']);
function topics(rows){
 const submitted=rows.find(row=>row.checkSubmitted===true);
 return combine(rows,(values,field)=>{
  if(field==='done')return combine(values,completion);
  if(field==='checkSubmitted'||field==='tried')return values.some(v=>v===true);
  if(field==='answers'&&record(submitted?.answers))return combine([submitted.answers,...values]);
  if(maps.has(field)&&values.every(record))return combine(values);
  return values.find(hasValue)??values[0];
 });
}
function migrate(storage,sharedKey){
 const legacy=sharedKey.slice(0,-suffix.length);
 const test=legacy.includes('-test-v1');
 if(/^mathquiz-(learning|badges)-(test-)?v1$/.test(legacy)){
  const raw=parse(storage.getItem(legacy));
  if(!Array.isArray(raw?.profiles))return null;
  const profiles=order(storage,test,raw.active).map(i=>raw.profiles[i]);
  const merged=legacy.startsWith('mathquiz-learning-')?p1(profiles):badges(profiles);
  return JSON.stringify({version:1,active:slots.includes(raw.active)?raw.active:0,profiles:[merged]});
 }
 const rows=order(storage,test).map(i=>parse(storage.getItem(legacy+'-'+i))).filter(Boolean);
 return rows.length?JSON.stringify(topics(rows)):null;
}
const wrappers=new WeakMap();
function storage(source){
 if(wrappers.has(source))return wrappers.get(source);
 const scoped={
  getItem(name){return source.getItem(name)??(name.endsWith(suffix)?migrate(source,name):null);},
  setItem(name,value){source.setItem(name,value);},
  removeItem(name){source.removeItem(name);}
 };
 wrappers.set(source,scoped);
 wrappers.set(scoped,scoped);
 return scoped;
}
root.MathQuizSharedProgress={key,storage};
})(typeof window==='undefined'?globalThis:window);
