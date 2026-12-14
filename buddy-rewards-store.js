/* Lifetime stars unlock permanent looks. New credit formats protect credits from older open tabs. */
((root)=>{'use strict';const Data=root.MathQuizBuddyRewardData||(typeof require==='function'?require('./buddy-rewards-data.js'):null),KEY='mathquiz-buddy-rewards-v1',MAX=1048576;
const emptyProfile=()=>({credits:[],owned:['plain'],equipped:'plain',layers:Data.outfit('plain')}),empty=()=>({version:2,profiles:[emptyProfile(),emptyProfile(),emptyProfile(),emptyProfile(),emptyProfile(),emptyProfile(),emptyProfile(),emptyProfile(),emptyProfile(),emptyProfile()]}),slot=i=>Number.isInteger(i)&&i>=0&&i<10;
const challengeCredit=id=>'challenge:'+id;
function allowed(){return new Set([...Data.credits(),...[...Object.keys(Data.challenges),...Data.lessonChallengeIds()].map(challengeCredit)]);}
function clean(raw,valid,shared=false){
 if(!raw||![1,2,3,4].includes(raw.version)||!Array.isArray(raw.profiles))return null;
 const unique=list=>[...new Set((Array.isArray(list)?list:[]).filter(k=>typeof k==='string'&&valid.has(k)))];
 const credits=shared?unique(raw.credits??raw.profiles.flatMap(p=>Array.isArray(p?.credits)?p.credits:[])):null;
 const profiles=[0,1,2,3,4,5,6,7,8,9].map(i=>{
  const r=raw.profiles[i],p=emptyProfile();
  if(!r||typeof r!=='object')return p;
  if(!shared)p.credits=unique(r.credits);
  const earned=(credits||p.credits).length;
  for(const look of Data.looks.slice(1))if(Array.isArray(r.owned)&&r.owned.includes(look.id)&&look.cost<=earned)p.owned.push(look.id);
  p.equipped=p.owned.includes(r.equipped)?r.equipped:'plain';
  p.layers=Array.isArray(r.layers)?Data.layers.map((k,i)=>{
   const id=r.layers[i];
   return p.owned.includes(id)&&Data.pieces.get(id)?.[k]?id:'plain';
  }):Data.outfit(p.equipped);
  return p;
 });
 return {version:Math.max(raw.version,2),profiles,...(shared?{credits}:{})};
}
function keys(view){const valid=allowed(),out=new Set();for(const row of view?.lessons||[]){for(const stage of ['together','easy','normal','difficult'])if((stage==='together'?row.together:row.levels?.[stage])===true){const k=`${row.year}:${row.topic}:${row.id}:${stage}`;if(valid.has(k))out.add(k);}}return [...out];}
function create(storage,test=false){const shared=root.MathQuizSharedProgress,legacyKey=test?'mathquiz-buddy-rewards-test-v1':KEY,key=shared?.key(legacyKey)||legacyKey;const initial=()=>({...empty(),...(shared?{credits:[]}:{})});let state=initial(),available=true,notice='',corrupt=false;
 function load(){let raw;try{raw=storage.getItem(key)??(shared?storage.getItem(legacyKey):null);}catch(e){available=false;notice='read';return false;}if(!raw){state=initial();available=true;notice='';corrupt=false;return true;}try{if(raw.length>MAX)throw Error('size');const next=clean(JSON.parse(raw),allowed(),Boolean(shared));if(!next)throw Error('version');state=next;available=true;notice='';corrupt=false;return true;}catch(e){available=false;notice='corrupt';corrupt=true;return false;}}
 function commit(next){if(!available||corrupt)return false;try{const raw=JSON.stringify(next);if(raw.length>MAX)throw Error('size');storage.setItem(key,raw);state=next;notice='';return true;}catch(e){available=false;notice='write';return false;}}
 function view(i){const p=state.profiles[slot(i)?i:0];const credits=state.credits||p.credits;return{credits:[...credits],owned:[...p.owned],equipped:p.equipped,layers:[...p.layers],earned:credits.length,spent:0,balance:credits.length,available,notice};}
 function addCredits(i,keys,version){
  const credits=state.credits||state.profiles[i].credits;
  const newKeys=keys.filter(key=>!credits.includes(key));
  if(!newKeys.length)return{ok:true,added:0,...view(i)};
  const next=JSON.parse(JSON.stringify(state));
  if(version)next.version=Math.max(next.version,version);
  (next.credits||next.profiles[i].credits).push(...newKeys);
  const ok=commit(next);
  return{ok,added:ok?newKeys.length:0,...view(i)};
 }
 load();return{key,get available(){return available;},get notice(){return notice;},get corrupt(){return corrupt;},reload:load,view,
 sync(i,progress){if(!slot(i)||!load())return{ok:false,added:0,...view(i)};return addCredits(i,keys(progress));},
 hasChallenge(i,id){return (state.credits||state.profiles[slot(i)?i:0].credits).includes(challengeCredit(id));},
 answerChallenge(i,id,answer){
  const question=Data.challenge(id);
  if(!slot(i)||!question||question.answer!==answer||!load())return{ok:false,added:0,...view(i)};
  return addCredits(i,[challengeCredit(id)],Object.hasOwn(Data.challenges,id)?3:4);
 },
 dress(i,id,layer='set',ownedOnly=false){
  if(!slot(i)||!load())return{ok:false,reason:'saving'};
  const p=state.profiles[i],item=Data.looks.find(x=>x.id===id);
  const index=Data.layers.indexOf(layer);
  if(!item||(layer!=='random'&&layer!=='set'&&(index<0||(id!=='plain'&&!Data.pieces.get(id)?.[layer]))))return{ok:false,reason:'look'};
  const next=JSON.parse(JSON.stringify(state)),target=next.profiles[i];
  if(!p.owned.includes(id)){
   if(ownedOnly||layer==='random'||view(i).earned<item.cost)return{ok:false,reason:'stars',...view(i)};
   target.owned.push(id);
  }
  if(layer==='random')target.layers=Data.surprise(p.layers,p.owned);
  else if(layer==='set')target.layers=Data.outfit(id);
  else target.layers[index]=id;
  target.equipped=Data.looks.find(x=>Data.outfit(x.id).join()===target.layers.join())?.id||'plain';
  const ok=commit(next);return{ok,reason:ok?'':'saving',...view(i)};
 },
 unlock(i,id){return this.dress(i,id);},
 purchase(i,id){return this.unlock(i,id);},
 wear(i,id){return this.dress(i,id,'set',true);}
 };
}
const api={create,keys,clean,emptyProfile,key:KEY,max:MAX};root.MathQuizBuddyRewardStore=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
