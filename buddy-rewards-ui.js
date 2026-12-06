/* Buddy wardrobe, reward announcements and entry points. */
((root)=>{'use strict';const D=root.MathQuizBuddyRewardData,S=root.MathQuizBuddyRewardStore,B=root.MathQuizBadgeStore,Learning=root.MathQuizBuddyLearning;if(!D||!S||!B||typeof document==='undefined')return;
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),names=[['Fox','狐狸'],['Owl','貓頭鷹'],['Otter','水獺']];let cache=null,cacheMode='',dialog=null,opener=null,pending=null,noticeTimer=null,scheduled=false,paintedContext='';
const isVisible=c=>Learning?.visible(c)!==false;
function context(override){const p=new URLSearchParams(location.search),home=root.MathQuizHome?.current?.(),ui=root.MathQuizLearnerUI;let slot=[0,1,2].includes(override)?override:home?.pupil??ui?.slot??Number(p.get('learner')||0);if(![0,1,2].includes(slot))slot=0;const year=home?.year||ui?.grade||Number(p.get('year')||p.get('p')||(location.pathname.match(/p([1-6])-/)||[])[1]||1);return{slot,year:[1,2,3,4,5,6].includes(year)?year:1,lang:p.get('lang')==='zh'?'zh':'en',test:p.get('learnTest')==='1',testEnabled:p.get('buddyTest')==='1',blocked:p.get('buddyStorage')==='off',badgesBlocked:p.get('badgeStorage')==='off'};}
function storage(c){if(c.blocked)return{getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};try{return localStorage;}catch(e){return{getItem(){throw e},setItem(){throw e}};}}
function ensure(c=context()){const mode=String(c.test)+String(c.blocked);if(!cache||cacheMode!==mode){cache=S.create(storage(c),c.test);cacheMode=mode;}return cache;}
function persist(c){return !c.test||c.testEnabled;}
function sessionKey(c){return c.test?'mathquiz-buddy-reward-handoff-test-v1':'mathquiz-buddy-reward-handoff-v1';}
function announce(added,c,handoff){if(!added||Learning?.visible(c)===false)return;if(handoff){try{sessionStorage.setItem(sessionKey(c),JSON.stringify({slot:c.slot,added,at:Date.now()}));}catch(e){}}else{pending={slot:c.slot,added,until:Date.now()+6500};clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{pending=null;paint();},6500);schedule();}}
function takeHandoff(c){try{const key=sessionKey(c),raw=JSON.parse(sessionStorage.getItem(key)||'null');if(!raw)return;if(Date.now()-raw.at>300000||!Number.isInteger(raw.added)||raw.added<1||raw.added>D.credits().length){sessionStorage.removeItem(key);return;}if(raw.slot!==c.slot)return;sessionStorage.removeItem(key);announce(raw.added,c,false);}catch(e){}}
function sync(opt={}){const c=context(opt.slot);if(!persist(c))return{ok:false,skipped:true,added:0};const result=ensure(c).sync(c.slot,opt.view||B.collect(storage(c),c.slot,c.test));if(result.added&&opt.notify)announce(result.added,c,opt.handoff);schedule();return result;}
function earnedBadges(c){
 return c.badgesBlocked?{}:B.readProfile?.(storage(c),c.slot,c.test)?.earned||{};
}
function currentPin(c){
 return Learning?.pinned(c,()=>earnedBadges(c))||'';
}
function clearPin(slot){
 const c=context(slot);
 if(Learning?.savePin(c,'',{}))schedule();
}
function changePin(c,id){
 const ok=Learning.savePin(c,id,earnedBadges(c));
 if(ok)paint();
 return ok;
}
function decorate(svg,slot){
 const c=context(slot),artwork=D.decorate(svg,ensure(c).view(c.slot).equipped);
 return Learning?.pinArtwork(artwork,currentPin(c))||artwork;
}
function go(file,c,extra={}){return file+'?'+new URLSearchParams({lang:c.lang,learner:c.slot,...(c.test?{learnTest:'1'}:{}),...(c.testEnabled?{buddyTest:'1'}:{}),...(new URLSearchParams(location.search).get('badgeTest')==='1'?{badgeTest:'1'}:{}),...extra});}
function preview(slot,look,pin=''){
 const base=root.MathQuizGraphics?.svg(['fox','owl','otter'][slot])||'',artwork=D.decorate(base,look);
 return Learning?.pinArtwork(artwork,pin)||artwork;
}
function restoreFocus(){
 const fallback=document.querySelector('.mq-more > summary,#home-badges,.mqui-badges,#badge-buddy');
 (opener?.isConnected&&opener.getClientRects().length?opener:fallback)?.focus();
}
function closePanel(){if(dialog?.open)dialog.close();restoreFocus();}
function getDialog(){if(dialog)return dialog;dialog=document.createElement('dialog');dialog.id='buddy-panel';dialog.className='buddy-panel';dialog.setAttribute('aria-labelledby','buddy-title');document.body.append(dialog);dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closePanel();}});dialog.addEventListener('close',restoreFocus);dialog.addEventListener('click',e=>{const close=e.target.closest('[data-buddy-close]');if(close){closePanel();return;}const button=e.target.closest('button[data-buddy-look]');if(!button)return;const c=context();if(!persist(c)){renderDialog('saving');return;}const api=ensure(c),id=button.dataset.buddyLook,result=api.view(c.slot).owned.includes(id)?api.wear(c.slot,id):api.unlock(c.slot,id);renderDialog(result.ok?'changed':result.reason||'saving');paint();dialog.querySelector('#buddy-current')?.focus();});return dialog;}
function renderDialog(message=''){const c=context(),zh=c.lang==='zh',T=(a,b)=>zh?b:a,L=x=>x[zh?1:0],api=ensure(c),v=api.view(c.slot),el=getDialog();if(!persist(c))v.available=false;const pin=currentPin(c),artwork=preview(c.slot,v.equipped,pin);const current=D.looks.find(x=>x.id===v.equipped)||D.looks[0];
 el.innerHTML=`<header class="buddy-panel-head"><h2 id="buddy-title">${T('My buddy','我的伙伴')}</h2><button type="button" data-buddy-close aria-label="${T('Close buddy panel','關閉伙伴面板')}">${T('Close','關閉')}</button></header><section class="buddy-hero"><div class="buddy-portrait" aria-hidden="true">${artwork}</div><div><h3>${L(names[c.slot])}</h3><p>${T('Let’s try a set together!','一起試做一組吧！')}</p><p class="buddy-wallet" role="status" aria-live="polite"><span aria-hidden="true">★</span> <strong>${v.earned}</strong> ${T('stars','星星')}</p><p id="buddy-current" tabindex="-1">${T('Wearing: ','現在穿戴：')}${L(current.name)}</p></div></section><p class="buddy-rule">${T('Finish a set: +1 ★. Stars stay.','完成一組：+1 ★。星星不會扣除。')}</p><p class="buddy-message" role="status">${message==='pin-error'?T('Could not save the badge choice.','未能儲存徽章設定。'):message==='changed'?T('New look!','新造型！'):message?T('Could not save that look. Keep learning and try again.','未能儲存造型。繼續學習，稍後再試。'):!v.available?T('Buddy looks are unavailable. You can keep learning.','暫時未能儲存伙伴造型，你仍可繼續學習。'):''}</p><div class="buddy-looks">${D.looks.map(look=>{const owned=v.owned.includes(look.id),wearing=look.id===v.equipped,label=wearing?T('Wearing','穿戴中'):owned?T('Wear','穿戴'):T('Unlock','解鎖');return`<article class="buddy-look${wearing?' is-wearing':''}" data-look-card="${look.id}"><div class="buddy-look-art" aria-hidden="true">${preview(c.slot,look.id)}</div><h3>${L(look.name)}</h3><p>${look.cost?(owned?T('Unlocked','已解鎖'):T('Unlock at ','累積 ')+look.cost+T(' ★',' ★ 解鎖')):T('Free','免費')}</p><button type="button" data-buddy-look="${look.id}" ${wearing||!v.available||(!owned&&v.earned<look.cost)?'disabled':''}>${label}</button></article>`;}).join('')}</div><footer class="buddy-panel-foot"><button type="button" class="buddy-return" data-buddy-close>${T('Back to learning','返回學習')}</button></footer><details class="buddy-about"><summary>${T('About stars','關於星星')}</summary><p>${T('Try together and lesson practice earn one star per finished set. Each set earns stars once; saved lesson practice counts too. Other practice banks and adult notes do not earn stars.','一起試和課節練習每完成一組可獲一粒星。每組只獲星一次，已存課節練習也計算。其他題庫和成人筆記不獲星。')}</p><p>${T('Reach the star total to unlock a look. Stars are never spent, and unlocked looks stay with this buddy on this browser. Dressing up does not change maths results.','累積所需星星即可解鎖造型，不會扣星。已解鎖造型按伙伴儲存在此瀏覽器，更換造型不會改變數學紀錄。')}</p></details>`;
 if(Learning){
  const extras=document.createElement('div');extras.className='buddy-extras';
  extras.append(Learning.badgePicker(c,earnedBadges(c),pin,go('progress.html',c,{year:c.year}),id=>{
   const saved=changePin(c,id);
   renderDialog(saved?'':'pin-error');
   el.querySelector('#buddy-pin-select')?.focus();
  }));
  if(v.earned>0)extras.append(Learning.milestone(c,artwork,v.earned));
  extras.append(Learning.bonus(c));
  el.querySelector('.buddy-rule').after(extras);
 }
}
function open(button){if(!isVisible(context()))return;opener=button||document.activeElement;sync();renderDialog();const el=getDialog();if(!el.open)el.showModal();el.querySelector('[data-buddy-close]')?.focus();}
function paint(){
 const c=context(),stamp=String(c.test)+String(c.blocked)+c.slot;
 if(stamp!==paintedContext){paintedContext=stamp;sync({slot:c.slot});}
 const v=ensure(c).view(c.slot),zh=c.lang==='zh',show=isVisible(c),pin=currentPin(c),artwork=preview(c.slot,v.equipped,pin);
 Learning?.paint(c,artwork,paint);
 Learning?.paintBadgeCards(c,show,pin,id=>changePin(c,id));
 if(!show&&dialog?.open)closePanel();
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
  const appearance=c.slot+':'+v.equipped+':'+pin;
  if(picture.dataset.buddyAppearance!==appearance&&artwork){picture.innerHTML=artwork;picture.dataset.buddyAppearance=appearance;}
 }
 const main=document.querySelector('main');let reward=main?.querySelector('.buddy-earned');
 if(!show&&pending?.slot===c.slot){pending=null;clearTimeout(noticeTimer);}
 if(show&&pending?.slot===c.slot&&pending.until>Date.now()&&main){
  if(!reward){
   reward=document.createElement('p');reward.className='buddy-earned';reward.setAttribute('role','status');
   const art=document.createElement('span');art.className='buddy-reward-portrait';art.setAttribute('aria-hidden','true');
   reward.append(art,document.createElement('span'));
   const next=main.querySelector('#next-action');
   if(next?.textContent.trim())next.before(reward);else main.querySelector('h1')?.after(reward);
  }
  Learning?.paintArtwork(reward.firstElementChild,artwork);
  const text=(zh?'你完成了練習！ +':'You finished a practice set! +')+pending.added+' ★';
  if(reward.lastElementChild.textContent!==text)reward.lastElementChild.textContent=text;
 }else reward?.remove();
 if(c.test&&c.testEnabled)for(const anchor of document.querySelectorAll('a[href]')){const u=new URL(anchor.href,location.href);if(u.origin===location.origin&&u.searchParams.get('learnTest')==='1'&&!u.searchParams.has('buddyTest')){u.searchParams.set('buddyTest','1');anchor.href=u.href;}}
}
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;paint();});}
function boot(){sync();const c=context();paintedContext=String(c.test)+String(c.blocked)+c.slot;takeHandoff(c);paint();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});addEventListener('storage',e=>{if(e.key===ensure().key){ensure().reload();paint();if(dialog?.open)renderDialog();}else if(e.key===Learning?.key(context()))paint();else if(e.key===Learning?.pinKey(context())||e.key===B.testKey(B.key,context().test)){paint();if(dialog?.open)renderDialog();}});}
root.MathQuizBuddy={sync,decorate,open,context,clearPin,view:()=>ensure().view(context().slot)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})(typeof window!=='undefined'?window:globalThis);
