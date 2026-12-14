/* Buddy wardrobe, reward announcements and entry points. */
((root)=>{'use strict';const D=root.MathQuizBuddyRewardData,S=root.MathQuizBuddyRewardStore,B=root.MathQuizBadgeStore,Learning=root.MathQuizBuddyLearning;if(!D||!S||!B||typeof document==='undefined')return;
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),names=[['Fox','狐狸'],['Owl','貓頭鷹'],['Otter','水獺'],['Platypus','鴨嘴獸'],['Panda','熊貓'],['Tortoise','陸龜'],['Rabbit','兔子'],['Kangaroo','袋鼠'],['Koala','樹熊'],['Bear','棕熊']];let cache=null,cacheMode='',dialog=null,opener=null,pending=null,scheduled=false,paintedContext='';
const isVisible=c=>Learning?.visible(c)!==false;
function context(override){const p=new URLSearchParams(location.search),home=root.MathQuizHome?.current?.(),ui=root.MathQuizLearnerUI;let slot=[0,1,2,3,4,5,6,7,8,9].includes(override)?override:home?.pupil??ui?.slot??Number(p.get('learner')||0);if(![0,1,2,3,4,5,6,7,8,9].includes(slot))slot=0;const year=home?.year||ui?.grade||Number(p.get('year')||p.get('p')||(location.pathname.match(/p([1-6])-/)||[])[1]||1);return{slot,year:[1,2,3,4,5,6].includes(year)?year:1,lang:p.get('lang')==='zh'?'zh':'en',test:p.get('learnTest')==='1',testEnabled:p.get('buddyTest')==='1',blocked:p.get('buddyStorage')==='off',badgesBlocked:p.get('badgeStorage')==='off'};}
function storage(c){if(c.blocked)return{getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};try{return localStorage;}catch(e){return{getItem(){throw e},setItem(){throw e}};}}
function ensure(c=context()){const mode=String(c.test)+String(c.blocked);if(!cache||cacheMode!==mode){cache=S.create(storage(c),c.test);cacheMode=mode;}return cache;}
function persist(c){return !c.test||c.testEnabled;}
function sessionKey(c){return c.test?'mathquiz-buddy-reward-handoff-test-v1':'mathquiz-buddy-reward-handoff-v1';}
function announce(added,ids,c,handoff){
 if((!added&&!ids.length)||!isVisible(c)||!document.querySelector('main h1'))return false;
 if(handoff){
  try{
   sessionStorage.setItem(sessionKey(c),JSON.stringify({slot:c.slot,added,ids,at:Date.now()}));
   return true;
  }catch{return false;}
 }
 const route=location.pathname+location.search;
 const previous=pending?.slot===c.slot&&pending.route===route?pending:null;
 pending={slot:c.slot,route,added:(previous?.added||0)+added,ids:[...new Set([...(previous?.ids||[]),...ids])],celebrated:false};
 schedule();
 return true;
}
function takeHandoff(c){
 try{
  const key=sessionKey(c),raw=JSON.parse(sessionStorage.getItem(key)||'null');
  if(!raw)return;
  if(Date.now()-raw.at>300000||!Number.isInteger(raw.added)||raw.added<0||raw.added>D.credits().length){
   sessionStorage.removeItem(key);
   return;
  }
  if(raw.slot!==c.slot)return;
  sessionStorage.removeItem(key);
  announce(raw.added,earnedIds(c,raw.ids),c,false);
 }catch{}
}
function sync(opt={}){
 const c=context(opt.slot);
 if(!persist(c))return{ok:false,skipped:true,added:0};
 const result=ensure(c).sync(c.slot,opt.view||B.collect(storage(c),c.slot,c.test));
 const ids=opt.notify?earnedIds(c,opt.badgeIds):[];
 const accepted=opt.notify&&announce(result.added,ids,c,opt.handoff);
 schedule();
 return {...result,inlineBadges:accepted?ids:[]};
}
function hasChallenge(id){
 const c=context();
 return ensure(c).hasChallenge(c.slot,id);
}
function answerChallenge(id,answer){
 const c=context();
 if(!persist(c)||!isVisible(c))return{ok:false,added:0};
 const result=ensure(c).answerChallenge(c.slot,id,answer);
 if(result.ok)schedule();
 return result;
}
function earnedIds(c,ids){
 if(!Array.isArray(ids)||!ids.length)return [];
 const earned=earnedBadges(c);
 return [...new Set(ids.filter(id=>Object.hasOwn(earned,id)))];
}
function earnedBadges(c){
 return c.badgesBlocked?{}:B.readProfile?.(storage(c),c.slot,c.test)?.earned||{};
}
function currentPin(c){
 return Learning?.pinned(c,()=>earnedBadges(c))||'';
}
function clearPin(slot){
 const slots=Number.isInteger(slot)?[slot]:names.map((_,i)=>i);
 for(const i of slots)Learning?.savePin(context(i),'',{});
 schedule();
}
function changePin(c,id){
 const ok=Learning.savePin(c,id,earnedBadges(c));
 if(ok)paint();
 return ok;
}
function decorate(svg,slot){
 const c=context(slot),artwork=D.decorate(svg,ensure(c).view(c.slot).layers);
 return Learning?.pinArtwork(artwork,currentPin(c))||artwork;
}
function go(file,c,extra={}){return file+'?'+new URLSearchParams({lang:c.lang,learner:c.slot,...(c.test?{learnTest:'1'}:{}),...(c.testEnabled?{buddyTest:'1'}:{}),...(new URLSearchParams(location.search).get('badgeTest')==='1'?{badgeTest:'1'}:{}),...extra});}
function preview(slot,look,pin='',pose,scope='preview'){
 const base=root.MathQuizGraphics?.svg(['fox','owl','otter','platypus','panda','tortoise','rabbit','kangaroo','koala','bear'][slot],pose)||'',artwork=D.decorate(base,look,scope);
 return Learning?.pinArtwork(artwork,pin,Boolean(pose))||artwork;
}
function restoreFocus(){
 const fallback=document.querySelector('.mq-more > summary,#home-badges,.mqui-badges,#badge-buddy');
 (opener?.isConnected&&opener.getClientRects().length?opener:fallback)?.focus();
}
function closePanel(){if(dialog?.open)dialog.close();restoreFocus();}
let category='head',page=0;
function getDialog(){if(dialog)return dialog;dialog=document.createElement('dialog');dialog.id='buddy-panel';dialog.className='buddy-panel';dialog.setAttribute('aria-labelledby','buddy-title');document.body.append(dialog);dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closePanel();}});dialog.addEventListener('close',restoreFocus);dialog.addEventListener('click',e=>{const close=e.target.closest('[data-buddy-close]');if(close){closePanel();return;}const tab=e.target.closest('[data-category]');
 if(tab){
  category=tab.dataset.category;page=0;renderDialog();
  dialog.querySelector('[data-category="'+category+'"]').focus({preventScroll:true});
  return;
 }
 const button=e.target.closest('button[data-buddy-look]');
 if(!button)return;
 const c=context();
 if(!persist(c)){renderDialog('saving');return;}
 const result=ensure(c).dress(c.slot,button.dataset.buddyLook,button.hasAttribute('data-surprise')?'random':category);
 renderDialog(result.ok?'changed':result.reason||'saving');paint();
 dialog.scrollTop=0;
 dialog.querySelector(result.ok?'#buddy-current':'.buddy-message')?.focus({preventScroll:true});
 });return dialog;}
function homeChooser(c,el,show,temporary){
 const T=(en,zh)=>c.lang==='zh'?zh:en;
 const label=document.createElement('label');
 label.className='buddy-setting buddy-panel-choice';
 const text=document.createElement('span');
 text.textContent=T('Change buddy','更換伙伴');
 const select=document.createElement('select');
 select.id='buddy-home-choice';
 for(const [slot,name] of names.entries())select.add(new Option(name[c.lang==='zh'?1:0],String(slot)));
 select.add(new Option(T('No buddy','不用學習伙伴'),'off'));
 select.value=show?String(c.slot):'off';
 label.append(text,select);
 el.querySelector('.buddy-panel-head').after(label);
 const gallery=document.createElement('div');
 gallery.className='pal-grid';
 gallery.setAttribute('role','group');
 gallery.setAttribute('aria-label',text.textContent);
 for(const [i,name] of names.entries()){
  const btn=document.createElement('button');
  btn.type='button';
  btn.setAttribute('aria-pressed',String(show&&i===c.slot));
  btn.setAttribute('aria-label',name[c.lang==='zh'?1:0]);
  btn.title=btn.getAttribute('aria-label');
  btn.innerHTML=preview(i,['plain','plain','plain'],'',undefined,'choose-'+i);
  btn.onclick=()=>{
   select.value=String(i);
   select.onchange();
   el.querySelectorAll('.pal-grid button')[i]?.focus({preventScroll:true});
  };
  gallery.append(btn);
 }
 label.after(gallery);
 if(temporary){
  const note=document.createElement('p');
  note.className='buddy-choice-note';
  note.setAttribute('role','status');
  note.textContent=T('This choice applies to this page.','此設定僅適用於本頁。');
  label.after(note);
 }
 select.onchange=()=>{
  const off=select.value==='off';
  if(!off)root.MathQuizHome.selectPupil(Number(select.value));
  const current=context();
  const saved=Learning.visible(current)===!off||Learning.setVisible(current,!off);
  paint();
  renderDialog('',!saved);
  el.querySelector('#buddy-home-choice').focus();
 };
}
function renderDialog(message='',temporary=false){const c=context(),zh=c.lang==='zh',T=(a,b)=>zh?b:a,L=x=>x[zh?1:0],api=ensure(c),v=api.view(c.slot),el=getDialog();if(!persist(c))v.available=false;const pin=currentPin(c),artwork=preview(c.slot,v.layers,pin,'standing','hero');const index=D.layers.indexOf(category);
 const selected=index<0?D.looks.find(x=>D.outfit(x.id).join()===v.layers.join())?.id:v.layers[index];
 const current=[...new Set(v.layers.filter(id=>id!=='plain'))].map(id=>L(D.looks.find(x=>x.id===id).name)).join(' + ')||L(D.looks[0].name);
 const labels={head:T('Headwear','頭飾'),body:T('Clothes','服裝'),extra:T('Accessories','配飾'),set:T('Sets','套裝')};
 const list=D.looks.filter(x=>x.id==='plain'||(index<0?D.outfit(x.id).filter(k=>k!=='plain').length>1:D.pieces.get(x.id)?.[category]));
 list.sort((a,b)=>Number(v.owned.includes(b.id))-Number(v.owned.includes(a.id)));
 const pages=Math.ceil(list.length/6);
 page=Math.min(page,pages-1);
 const pager=`<div class="mix-pages"><button type="button" data-step="-1" aria-label="${T('Previous page','上一頁')}" ${page?'':'disabled'}>‹</button>
 <select aria-label="${T('Wardrobe page','衣櫃頁數')}">${Array.from({length:pages},(_,i)=>`<option value="${i}" ${i===page?'selected':''}>${i+1} / ${pages} · ${L(list[i*6+(i?0:1)].name)}</option>`).join('')}</select>
 <button type="button" data-step="1" aria-label="${T('Next page','下一頁')}" ${page+1===pages?'disabled':''}>›</button></div>`;
 const cards=list.slice(page*6,page*6+6).map(look=>{
  const owned=v.owned.includes(look.id),wearing=look.id===selected,clear=look.id==='plain';
  const trial=index<0?D.outfit(look.id):v.layers.map((x,i)=>i===index?look.id:x);
  const name=clear?(index<0?T('Everyday','平日模樣'):T('None','不配戴')):L(look.name);
  const label=wearing?T('Selected','已選擇'):clear?T('Remove','除下'):owned?T('Wear','穿戴'):T('Unlock','解鎖');
  return `<article class="buddy-look${wearing?' is-wearing':''}${owned?'':' is-locked'}" data-look-card="${look.id}">
    <div class="buddy-look-art" aria-hidden="true">${preview(c.slot,trial,'','standing','card-'+look.id)}</div>
    <h3>${name}</h3><p>${clear?T('Free','免費'):owned?T('Unlocked','已解鎖'):look.cost+' ★'}</p>
    <button type="button" data-buddy-look="${look.id}" aria-label="${label} · ${name}" ${wearing||!v.available||(!owned&&v.earned<look.cost)?'disabled':''}>${label}</button></article>`;
 }).join('');
 const canMix=v.owned.length>1&&!(v.owned.length===2&&v.layers.filter(id=>id!=='plain').length===1&&D.outfit(v.owned[1]).filter(id=>id!=='plain').length===1);
 const controls=`<div class="mix-controls">
 <button type="button" data-surprise data-buddy-look="plain" ${!v.available||!canMix?'disabled':''}>✦ ${T('Surprise me!','給我驚喜！')}</button>
 <p>${!canMix?T('Unlock another piece for a surprise!','再解鎖一件，試試驚喜配搭！'):T('Mix your unlocked pieces.','隨機配搭已解鎖的造型。')}</p>
 </div><div class="mix-tabs" role="group" aria-label="${T('Wardrobe','衣櫃')}">${Object.entries(labels).map(([k,label])=>`<button type="button" data-category="${k}" aria-pressed="${category===k}">${label}</button>`).join('')}</div>
 <p class="mix-tip">${T('Unlock once for all matching pieces. Sets replace the whole outfit.','解鎖一次即可獲得所有同款配件。選擇套裝會更換全套造型。')}</p>`;
  el.innerHTML=`<header class="buddy-panel-head"><h2 id="buddy-title">${T('My buddy','我的伙伴')}</h2><button type="button" data-buddy-close aria-label="${T('Close buddy panel','關閉伙伴面板')}">${T('Close','關閉')}</button></header>`;
 const home=Boolean(root.MathQuizHome?.selectPupil&&Learning);
 const show=isVisible(c);
 if(home)homeChooser(c,el,show,temporary);
 if(!show)return;
 el.insertAdjacentHTML('beforeend',`<section class="buddy-hero"><div class="buddy-portrait" aria-hidden="true">${artwork}</div><div><h3>${L(names[c.slot])}</h3><p>${T('Let’s try a set together!','一起試做一組吧！')}</p><p class="buddy-wallet" role="status" aria-live="polite"><span aria-hidden="true">★</span> <strong>${v.earned}</strong> ${T('stars','星星')}</p><p id="buddy-current" tabindex="-1">${T('Wearing: ','現在穿戴：')}${current}</p></div></section><p class="buddy-rule">${T('Finish a set or solve a buddy challenge: +1 ★. Stars stay and all buddies share them.','完成一組練習或答對伙伴挑戰：+1 ★。所有伙伴共用星星，星星不會扣除。')}</p><p class="buddy-message" tabindex="-1" role="status">${message==='pin-error'?T('Could not save the badge choice.','未能儲存徽章設定。'):message==='changed'?T('New look!','新造型！'):message?T('Could not save that look. Keep learning and try again.','未能儲存造型。繼續學習，稍後再試。'):!v.available?T('Buddy looks are unavailable. You can keep learning.','暫時未能儲存伙伴造型，你仍可繼續學習。'):''}</p>${controls}${pager}<div class="buddy-looks">${cards}</div><footer class="buddy-panel-foot"><button type="button" class="buddy-return" data-buddy-close>${T('Back to learning','返回學習')}</button></footer><details class="buddy-about"><summary>${T('About stars','關於星星')}</summary><p>${T('Earn one star the first time you finish a lesson practice set or answer a buddy challenge correctly. Your saved lesson practice counts too.','首次完成一組課節練習或答對一道伙伴挑戰可獲一粒星。已儲存的課節練習也計算。')}</p><p>${T('Reach the star total to unlock a look. Stars are never spent, and unlocked looks stay with this buddy on this browser. Dressing up does not change maths results.','累積所需星星即可解鎖造型，不會扣星。已解鎖造型按伙伴儲存在此瀏覽器，更換造型不會改變數學紀錄。')}</p></details>`);
 const picker=el.querySelector('.mix-pages select');
 function turn(n){
  page=n;renderDialog();
  const next=el.querySelector('.mix-pages select');
  next.focus({preventScroll:true});
  el.scrollTop+=next.getBoundingClientRect().top-el.querySelector('.buddy-panel-head').getBoundingClientRect().bottom-10;
 }
 picker.onchange=()=>turn(Number(picker.value));
 for(const button of el.querySelectorAll('[data-step]'))button.onclick=()=>turn(page+Number(button.dataset.step));
 if(Learning){
  const extras=document.createElement('div');extras.className='buddy-extras';
  extras.append(Learning.badgePicker(c,earnedBadges(c),pin,go('progress.html',c,{year:c.year}),id=>{
   const saved=changePin(c,id);
   renderDialog(saved?'':'pin-error');
   el.querySelector('#buddy-pin-select')?.focus();
  }));
  if(v.earned>0)extras.append(Learning.milestone(c,preview(c.slot,v.layers,pin),v.earned));
  el.querySelector('.buddy-looks').after(extras);if(category==='extra')el.querySelector('.mix-tabs').after(extras.firstElementChild);el.querySelector('.buddy-looks').after(el.querySelector('.buddy-rule'));
 }
}
function open(button){category='head';page=0;if(!isVisible(context())&&!button?.matches('.buddy-home-portrait'))return;opener=button||document.activeElement;sync();renderDialog();const el=getDialog();if(!el.open)el.showModal();el.querySelector('[data-buddy-close]')?.focus();}
function paint(){
 const c=context(),stamp=String(c.test)+String(c.blocked)+c.slot;
 if(stamp!==paintedContext){paintedContext=stamp;sync({slot:c.slot});}
 const v=ensure(c).view(c.slot),zh=c.lang==='zh',show=isVisible(c),pin=currentPin(c),artwork=preview(c.slot,v.layers,pin);
 Learning?.paint(c,show&&document.querySelector('#home-start')?preview(c.slot,v.layers,pin,'wave'):artwork,names[c.slot][zh?1:0],paint);
 Learning?.paintBadgeCards(c,show,pin,id=>changePin(c,id));
 if(!show&&dialog?.open&&!root.MathQuizHome?.selectPupil)closePanel();
 const badgeHero=document.querySelector('.badge-hero>div');
 if(badgeHero&&!document.querySelector('#badge-buddy')){
  const button=document.createElement('button');button.type='button';button.id='badge-buddy';button.className='buddy-open';badgeHero.append(button);
 }
 for(const anchor of document.querySelectorAll('#home-badges,.mqui-badges,#badge-buddy')){
  const badge=anchor.id==='badge-buddy';
  if(badge)anchor.hidden=!show;
  const label=show?(badge?(zh?'打扮伙伴':'Dress buddy'):(zh?'我的伙伴':'My buddy'))+' · ★ '+v.earned:(zh?'我的徽章':'My badges');
  if(anchor.textContent!==label)anchor.textContent=label;
  if(!anchor.dataset.buddyBound){
   anchor.dataset.buddyBound='1';
   anchor.addEventListener('click',e=>{if(isVisible(context())){e.preventDefault();open(anchor);}});
   anchor.addEventListener('keydown',e=>{if(e.key===' '&&anchor.tagName==='A'&&isVisible(context())){e.preventDefault();open(anchor);}});
  }
  if(show){
   anchor.setAttribute('role','button');anchor.setAttribute('aria-haspopup','dialog');anchor.setAttribute('aria-controls','buddy-panel');
  }else{
   anchor.removeAttribute('role');anchor.removeAttribute('aria-haspopup');anchor.removeAttribute('aria-controls');
  }
 }
 for(const picture of document.querySelectorAll('.mq-pupil-picture,.badge-avatar')){
  const appearance=c.slot+':'+v.layers+':'+pin;
  if(picture.dataset.buddyAppearance!==appearance&&artwork){picture.innerHTML=artwork;picture.dataset.buddyAppearance=appearance;}
 }
 const main=document.querySelector('main');
 if(pending&&(!show||pending.slot!==c.slot||pending.route!==location.pathname+location.search))pending=null;
 if(pending){
  pending.ids=earnedIds(c,pending.ids);
  if(!pending.added&&!pending.ids.length)pending=null;
 }
 const rewardArt=pending?preview(c.slot,v.layers,pin,pending.celebrated?'wave':'standing'):'';
 Learning?.paintReward(main,c,rewardArt,pending,paint,pin,id=>changePin(c,id));
 if(c.test&&c.testEnabled)for(const anchor of document.querySelectorAll('a[href]')){const u=new URL(anchor.href,location.href);if(u.origin===location.origin&&u.searchParams.get('learnTest')==='1'&&!u.searchParams.has('buddyTest')){u.searchParams.set('buddyTest','1');anchor.href=u.href;}}
}
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;paint();});}
function boot(){sync();const c=context();paintedContext=String(c.test)+String(c.blocked)+c.slot;takeHandoff(c);paint();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});addEventListener('storage',e=>{if(e.key===ensure().key){ensure().reload();paint();if(dialog?.open)renderDialog();}else if(e.key===Learning?.key(context())){paint();if(dialog?.open)renderDialog();}else if(e.key===Learning?.pinKey(context())||e.key===B.keyFor(B.testKey(B.key,context().test))){paint();if(dialog?.open)renderDialog();}});}
root.MathQuizBuddy={sync,hasChallenge,answerChallenge,decorate,open,context,clearPin,view:()=>ensure().view(context().slot)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})(typeof window!=='undefined'?window:globalThis);
