/* Pupil-facing buddy controls, examples and challenges. */
(() => {
  'use strict';
  const settingsPrefix = 'mathquiz-buddy-visible-';
  const temporary = new Map();
  const lastArtwork = new WeakMap();
  const profileNames = new WeakMap();
  const guides = new WeakMap();
  let guideSession;
  const rewardData = window.MathQuizBuddyRewardData;
  const requestedGrades = new Set();
  const unavailableGrades = new Set();

  function loadGradeChallenges(year, refresh) {
    if (window.MathQuizBuddyLessonQuestions?.[year] || unavailableGrades.has(year)) return true;
    if (!requestedGrades.has(year)) {
      requestedGrades.add(year);
      const script = make('script');
      script.src = `buddy-lesson-questions-p${year}.js?v=pupil-language-r1`;
      script.onload = refresh;
      script.onerror = () => {
        unavailableGrades.add(year);
        refresh();
      };
      document.head.append(script);
    }
    return false;
  }

  function homeChallenges(year) {
    const curated = Object.entries(rewardData.challenges).filter(([, question]) => question.lesson?.[0] === year);
    const covered = new Set(curated.map(([, question]) => question.lesson[1]));
    const lessons = window.MathQuizLearnerCatalog?.[year]?.flatMap(topic => topic.lessons) || [];
    const additional = lessons.filter(lesson => !covered.has(lesson.id))
      .map(lesson => rewardData.lessonChallengeId(lesson.id)).filter(id => rewardData.challenge(id));
    return [...curated.map(([id]) => id), ...additional];
  }

  function key(c) {
    return settingsPrefix + (c.test ? 'test-' : '') + 'v1-' + c.slot;
  }

  function visible(c) {
    const name = key(c);
    if (temporary.has(name)) return temporary.get(name);
    if (c.blocked) return true;
    try {
      return localStorage.getItem(name) !== 'off';
    } catch {
      return true;
    }
  }

  function setVisible(c, value) {
    const name = key(c);
    try {
      if (c.blocked) throw new Error('Storage unavailable');
      localStorage.setItem(name, value ? 'on' : 'off');
      temporary.delete(name);
      return true;
    } catch {
      temporary.set(name, value);
      return false;
    }
  }

  function translate(c, en, zh) {
    return c.lang === 'zh' ? zh : en;
  }

  function make(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    if (tag === 'button') node.type = 'button';
    return node;
  }

  function paintSetting(container, c, show, refresh) {
    let label = container?.querySelector('.buddy-setting');
    if (!container) return;
    if (!label) {
      label = make('label', 'buddy-setting');
      const select = make('select');
      select.append(
        new Option(translate(c, 'With buddy', '有學習伙伴'), 'on'),
        new Option(translate(c, 'No buddy', '不用學習伙伴'), 'off')
      );
      const text = make('span', '', translate(c, 'Study buddy', '學習伙伴設定'));
      const status = make('small');
      status.setAttribute('role', 'status');
      label.append(text, select, status);
      select.addEventListener('change', () => {
        const current = MathQuizBuddy.context();
        status.textContent = setVisible(current, select.value === 'on') ? '' :
          translate(current, 'This choice applies to this page.', '此設定僅適用於本頁。');
        refresh();
      });
      container.append(label);
    }
    if (label.dataset.slot !== String(c.slot)) {
      label.dataset.slot = c.slot;
      label.querySelector('small').textContent = '';
    }
    label.querySelector('select').value = show ? 'on' : 'off';
  }

  function profileLabel(c, slot) {
    return translate(c, 'Pupil ' + (slot + 1), '學生 ' + (slot + 1));
  }

  function paintProfile(c, show) {
    const select = document.querySelector('#home-learner, #badge-learner, .mq-person select');
    if (select && [...select.options].every(option => /^[0123456789]$/.test(option.value))) {
      for (const option of select.options) {
        if (!profileNames.has(option)) profileNames.set(option, option.textContent);
        const name = show ? profileNames.get(option) : profileLabel(c, Number(option.value));
        if (option.textContent !== name) option.textContent = name;
      }
      const label = translate(c, 'Pupil', '學生');
      if (select.hasAttribute('aria-label')) {
        select.setAttribute('aria-label', show ? translate(c, 'Learning buddy', '學習伙伴') : label);
      }
      for (const node of select.labels || []) {
        if (!profileNames.has(node)) profileNames.set(node, node.textContent);
        const text = show ? profileNames.get(node) : label;
        if (node.textContent !== text) node.textContent = text;
      }
    }
    const kicker = document.querySelector('.badge-kicker');
    if (!kicker) return;
    if (!profileNames.has(kicker)) profileNames.set(kicker, kicker.textContent);
    const name = show ? profileNames.get(kicker) : profileLabel(c, c.slot);
    if (kicker.textContent !== name) kicker.textContent = name;
  }

  function paintHome(c, show, artwork, refresh) {
    const start = document.querySelector('#home-start');
    if (!start) return;
    let actions = start.closest('.buddy-home-actions');
    if (!actions) {
      actions = make('div', 'buddy-home-actions');
      start.before(actions);
      actions.append(start);
    }

    let portrait = actions.querySelector('.buddy-home-portrait');
    if (!portrait) {
      portrait = make('button', 'buddy-home-portrait');
      portrait.setAttribute('aria-haspopup', 'dialog');
      portrait.setAttribute('aria-controls', 'buddy-panel');
      portrait.onclick = () => MathQuizBuddy.open(portrait);
      actions.append(portrait);
    }
    const label = show ? translate(c, 'My buddy', '我的伙伴') : translate(c, 'Choose a buddy', '選擇伙伴');
    portrait.setAttribute('aria-label', label);
    portrait.classList.toggle('is-quiet', !show);
    if (show) {
      if (lastArtwork.get(portrait) !== artwork) styleBuddy(portrait, true);
      paintArtwork(portrait, artwork);
    }
    else if (portrait.textContent !== label || portrait.firstElementChild) {
      portrait.textContent = label;
      lastArtwork.delete(portrait);
    }

    const hero = start.closest('.mq-home-hero');
    const context = `${c.year}:${c.slot}`;
    let challenge = hero.nextElementSibling;
    if (!show || !loadGradeChallenges(c.year, refresh)) {
      if (challenge?.matches('.buddy-home-challenge')) challenge.hidden = true;
      return;
    }
    if (!challenge?.matches('.buddy-home-challenge') || challenge.dataset.context !== context) {
      const ids = homeChallenges(c.year);
      if (!ids.length) return;
      const replacement = challengePanel(c, ids);
      replacement.classList.add('buddy-home-challenge');
      replacement.dataset.context = context;
      if (challenge?.matches('.buddy-home-challenge')) {
        replacement.open = challenge.open;
        challenge.replaceWith(replacement);
      } else hero.after(replacement);
      challenge = replacement;
    }
    challenge.hidden = false;
  }

  function paintArtwork(container, artwork) {
    if (lastArtwork.get(container) === artwork) return;
    container.innerHTML = artwork;
    lastArtwork.set(container, artwork);
  }

  // Only respond to a new action. Repainting saved answers stays quiet.
  // Rotate each collection independently. Only animation and phrase indices
  // survive navigation in this tab, never answers or scores.
  const rotations = new Map();
  function choose(group, list) {
    const key = 'mq-joy-v1-' + group;
    let state = rotations.get(key);
    if (!state) {
      try { state = JSON.parse(sessionStorage.getItem(key)); } catch {}
      if (!Array.isArray(state) || !state.length || !state.every(i => Number.isInteger(i) && i >= 0 && i < list.length)) state = [-1];
    }
    if (state.length === 1) {
      const last = state[0];
      const bag = list.map((_, i) => i);
      for (let i = bag.length - 1; i > 0; --i) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      if(last===-1 && (group.startsWith('pal-')||group.startsWith('encore-words-'))){
        const first=bag.indexOf(0);
        [bag[first],bag[0]]=[bag[0],bag[first]];
      }
      if (bag[0] === last) [bag[0], bag[1]] = [bag[1], bag[0]];
      state = [last, ...bag];
    }
    state.shift();
    rotations.set(key, state);
    try { sessionStorage.setItem(key, JSON.stringify(state)); } catch {}
    return list[state[0]];
  }

  const pals = [["You looked again and cracked it!", "再細看一次，你就找到了答案！"], ["You tried again. What clicked?", "你再試成功了！哪一步想通了？"], ["Splash! You tried again and got it!", "水花飛起來了！你再試成功了！"], ["A second look did the trick!", "再想一想，你就做到了！"], ["A panda hug for sticking with it!", "你堅持到底了！送你一個熊貓抱抱！"], ["Step by step, you got there!", "一步一步來，你終於做到了！"], ["You hopped back in and solved it!", "再試一次，答對了！一起跳一跳！"], ["You gave it another go. Big leap!", "你又試了一次，向前跳了一大步！"], ["You kept going. Let’s enjoy that!", "你沒有放棄，一起為自己鼓掌吧！"],["You kept trying! Bear high five!", "你堅持再試，和棕熊擊掌吧！"]];
  const signatures = [
    [['Mystery solved!', '謎題解開了！'],['Look for one more clue.', '再找一個提示吧。']],
    [['A wise move!', '好方法！'],['Which number do we need?', '我們需要哪個數？']],
    [['Splash! You did it!', '撲通！你做到了！'],['Let’s dive back in together.', '一起再試吧。']],
    [['Your idea worked!', '你的方法成功了！'],['Can we draw it?', '試試畫出來，好嗎？']],
    [['A big panda high five!', '熊貓跟你擊掌！'],['Take your time. I’m here.', '慢慢來，我陪你。']],
    [['Every step counted!', '每一步都有用！'],['Let’s check one step at a time.', '我們一步一步檢查吧。']],
    [['A happy hop for you!', '為你開心跳一跳！'],['One little hop at a time.', '一次跳一小步吧。']],
    [['What a leap!', '向前跳了一大步！'],['Let’s try a smaller step.', '試試先做一小步。']],
    [['Time for a happy stretch!', '開心地伸個懶腰吧！'],['Take a breath. Try again.', '深呼吸，再試一次。']]
    ,[['Sweet as honey!','答對了，甜得像蜜糖！'],['Let’s work it out together.','一起慢慢算吧。']]
  ];
  const phrases = {
    cheer: [
      ['You got it! How did you know?', '答對了！你是怎樣想的？'], ['You did it! Teach me your way?', '成功了！教我你的方法，好嗎？'],
      ['You got it!', '答對了！'], ['High five!', '擊掌！'],
      ['You solved it!', '你解開了！'], ['Nice work!', '做得好！'],
      ['That’s it!', '就是這樣！'], ['We did it!', '我們做到啦！'],
      ['Spot on!', '完全正確！'], ['Give yourself a clap!', '為自己拍拍手！']
    ],
    comeback: [
      ['You kept trying. High five!', '你堅持再試，擊掌！'], ['You fixed it! What changed?', '你改對了！哪一步不同了？'], ['You tried again. I’m proud of you!', '你肯再試，真棒！'],
      ['You tried again and got it!', '再試就答對了！'],
      ['You found the fix!', '你找到要改的地方了！'],
      ['You kept going. It worked!', '你沒有放棄，成功了！'],
      ['You worked it out this time!', '這次你解開了！'],
      ['That second look helped!', '再看一次就明白了！']
    ],
    support: [
      ['Which number could we start with?', '可以先看哪個數？'], ['Let’s read it slowly.', '一起慢慢讀題目吧。'], ['Can we draw it?', '試試畫出來，好嗎？'],
      ['Take your time.', '慢慢來。'], ['Let’s try one step.', '我們先試一步。'],
      ['I’m here with you.', '我陪你一起想。'], ['What do we know?', '我們知道甚麼？'],
      ['Let’s look again.', '一起再看一次。'], ['What are we finding?', '題目要我們找甚麼？'],
      ['Try a different way.', '換個方法試試。'], ['A little pause is OK.', '休息一下也可以。']
    ]
  };
  const celebrations = ['hop','skip','boogie','twirl','leap','bounce'];
  const gentle = ['nod','lean','peek','sway'];
  function styleBuddy(face, happy) {
    face.dataset.mood = happy ? 'cheer' : 'support';
    face.dataset.move = choose(happy ? 'dance' : 'gentle', happy ? celebrations : gentle);
    if (happy) face.dataset.confetti = choose('confetti', ['sun','mint','berry','sky']);
  }

  let buddyContext;
  const retries = new Set();
  function reactionKey(output) {
    const card = output.closest('.mq-focus-card,article');
    return output.parentElement?.querySelector('form[data-answer]')?.dataset.answer ||
      (output.closest('#practice-form') ? 'practice-set' : card?.id);
  }

  let currentArt = '';
  let pendingMotion;
// Only anonymous practice counts, never answer text. Shared across buddies.
function rainbowLog(root){
 const params=new URLSearchParams(location.search),y=Number(location.pathname.match(/p([2-6])-learn\.html$/)?.[1]||1)
 const key='mq.rainbow.'+(params.has('learnTest')||params.has('badgeTest')?'test.':'')+y
 const read=()=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
 const update=fn=>{try{let d=read();fn(d);localStorage.setItem(key,JSON.stringify(d))}catch{}}
// No answer values or help notes are copied into the parent report.
const opened21=new Set()
const lesson21=()=>{const p=new URLSearchParams(location.search);return p.get('lesson')+':'+(p.get('level')||p.get('stage'))+':'}
const card21=node=>node?.closest?.('article,.mq-focus-card,.learn-question,#practice-form')
function item21(node){
 const c=card21(node)
 return y===1?'practice-set':c?.querySelector('form[data-answer]')?.dataset.answer||c?.id||''
}
function mark21(node){
 let id=item21(node)
 if(!id){
 const f=window.MathQuizLearnerFocus?.current
 if(!f?.all)id=item21(document.querySelector('.mq-focus-card[data-focus-index="'+(f?.index||0)+'"]'))
 }
 opened21.add(lesson21()+(id||'*'))
}
document.addEventListener('click',e=>{
 const a=e.target.closest?.('summary,.mq-return-example,.buddy-turn-hint')
 if(!a)return
 if(a.matches('.mq-return-example,.buddy-turn-hint')||(!a.parentElement.open&&(/^(Hint|提示)$/.test(a.textContent.trim())||a.parentElement.matches('.mq-worked-example'))))mark21(a)
},true)
let submitted21=null
document.addEventListener('submit',e=>{
 submitted21=null
 const form=e.target
 if(!form.matches('form[data-answer],form[data-question],#practice-form'))return
 const p=new URLSearchParams(location.search),stage=p.get('level')||p.get('stage'),id=form.dataset.question||form.dataset.answer
 let support=opened21.has(lesson21()+item21(form))||opened21.has(lesson21()+'*')||!!card21(form)?.querySelector('details[data-hint][open]')?'hint':'none'
 const note=document.getElementById('help-'+id)?.value?.trim().toLowerCase()
 if(note){
 if(/^(yes|with help|helped|有|有幫忙|是|有人幫忙)[.!。！]?$/.test(note))support='reported'
 else if(support==='none')support=/^(no|none|myself|no help|independent|沒有|冇|無|自己|沒有幫忙)[.!。！]?$/.test(note)?'independent':'unknown'
 }
 let issue='other'
 try{
 const data=window['MathQuizP'+y+'Data']
 const q=(y===2?data.all:data.lessons.find(l=>l.id===p.get('lesson'))[stage]).find(v=>v.id===id)
 const raw=form.elements.answer?.value?.normalize('NFKC').trim(),a=Number(raw),b=Number(q.answer)
 if(!['choice','order','fields','parts','clock24'].includes(q.type)&&raw&&Number.isFinite(a)&&Number.isFinite(b)&&a!==b){
 if(q.ops==='-'&&q.a?.length===2&&q.a[0]%10<q.a[1]%10&&a===b+10)issue='exchange'
 else if(a&&b&&(a===b*10||a*10===b||a===b*100||a*100===b))issue='place'
 else if(Math.abs(a-b)===1)issue='one'
 }
 }catch{}
 submitted21={support,issue}
},true)
function log21(d,rec,ok,ref){
 const date=new Date(Date.now()+28800000).toISOString().slice(0,10)
 const days=d.days21??={},row=days[date]??={checks:0,right:0,first:0,won:0}
 row.checks++;if(ok)row.right++
 if(rec.tries===1){row.first++;if(ok)row.won++}
 if(Object.keys(days).length>90)delete days[Object.keys(days).sort()[0]]
 rec.support21=submitted21?.support||'unknown'
 if(rec.tries===1)rec.start21=rec.support21
 if(!ok){
 let errors=rec.errors21??={},k=submitted21?.issue||'other'
 errors[k]=(errors[k]||0)+1
 }
 opened21.delete(ref);opened21.delete(lesson21()+'*');submitted21=null
}

 let away=Date.now(),last=away,seconds=0
 for(let ev of ['pointerdown','keydown','scroll','input'])window.addEventListener(ev,()=>away=Date.now(),true)
 function tick(){
 const now=Date.now(),elapsed=Math.min(5,(now-last)/1000);last=now
 if(document.hidden||now-away>60000||!new URLSearchParams(location.search).get('lesson'))return
 seconds+=elapsed
 if(seconds>=5)flush()
 }
 function flush(){if(seconds>0){update(d=>d.seconds=(d.seconds||0)+seconds);seconds=0}}
 if(/\/(p[2-6]-)?learn\.html$/.test(location.pathname)){
 setInterval(tick,2000);window.addEventListener('pagehide',flush);document.addEventListener('visibilitychange',flush)
 }
 return (out,ok,id)=>{
 if(!out||typeof ok!=='boolean'||String(id).startsWith('bonus-'))return
 const p=new URLSearchParams(location.search),lesson=p.get('lesson'),stage=p.get('level')||p.get('stage')
 if(!lesson||!stage||!/^[\w-]{1,80}$/.test(lesson)||!['easy','normal','difficult','together','practice'].includes(stage))return
 const ref=lesson+':'+stage+':'+String(id||out.id||'set').slice(0,100)
 update(d=>{
 const rec=(d.items??={})[ref]??={lesson,stage,first:ok,tries:0}
 rec.tries++;rec.done=ok;rec.when=Date.now();if(!ok)rec.missed=true
 try{log21(d,rec,ok,ref)}catch{}
 })
 }
}
const recordRainbow=rainbowLog(window)

  function react(output, correct, key = output && reactionKey(output)) {
    try{recordRainbow(output,correct,key)}catch{}
    if (!output || !currentArt || document.body.hasAttribute('data-buddy-quiet')) return;
    document.querySelectorAll('.buddy-response').forEach(old => old.remove());
    const face = make('span', 'buddy-reaction');
    face.setAttribute('aria-hidden', 'true');
    const kind = correct ? (retries.has(key) ? 'comeback' : 'cheer') : 'support';
    if (key) {
      if (correct) retries.delete(key);
      else retries.add(key);
    }
    face.dataset.result = kind;
    styleBuddy(face, correct);
    const response = make('span', 'buddy-response');
    let pool=[(signatures[buddyContext.slot]||signatures[0])[correct?0:1],...phrases[kind]], group='pal-'+kind+'-'+buddyContext.slot;
    if(kind==='comeback'){
      face.dataset.encore=choose('encore',['star','heart','sun']);
      pool=[pals[buddyContext.slot]||pals[0],...pool];
      group='encore-words-'+buddyContext.slot;
    }
    const words = translate(buddyContext, ...choose(group, pool));
    response.append(face, make('span', 'buddy-words', words));
    paintArtwork(face, currentArt);
    pendingMotion?.disconnect();
    if (window.IntersectionObserver) {
      face.classList.add('buddy-waiting');
      pendingMotion = new IntersectionObserver(([entry], observer) => {
        if (entry.intersectionRatio < .5) return;
        face.classList.remove('buddy-waiting');
        observer.disconnect();
      }, {threshold: .5});
      pendingMotion.observe(face);
    }
    output.prepend(response);
  }

  function guideMotion(portrait, finished) {
    const svg = portrait.querySelector('svg');
    if (!svg) return;
    // A fresh animation for each press, including consecutive steps.
    portrait.removeAttribute('data-mood');
    void svg.getBoundingClientRect();
    styleBuddy(portrait, finished);
  }

  function paintGuide(example, c, show, artwork, name) {
    if (!example) return;
    let guide = guides.get(example);
    if (!guide && !show) return;
    if (!guide) {
      const body = example.querySelector('.mq-example-body');
      const list = body.querySelector(':scope > ol');
      const board = body.querySelector('.mq-exchange');
      const answer = body.querySelector('.mq-example-answer');
      const steps = [...list.children, answer];
      const previous = board && make('button', '', translate(c, 'Back', '上一步'));
      if (board) [...list.children].forEach((item,i) => { item.value = i + 1; });
      if (steps.length < 2) return;

      const route = [location.href.split('#')[0], c.slot, example.dataset.workedExample].join('|');
      if (guideSession?.route !== route) guideSession = {route, count: board ? 1 : 0};
      const state = guideSession;
      const row = make('div', 'buddy-guide');
      const portrait = make('span', 'buddy-turn-portrait');
      portrait.setAttribute('aria-hidden', 'true');
      const advance = make('button');
      const all = make('button', '', translate(c, 'Show all steps', '顯示全部步驟'));
      const status = make('span', 'buddy-guide-status');
      status.setAttribute('role', 'status');
      const challenge = bonus(c, example.dataset.workedExample);
      challenge?.classList.add('buddy-guide-challenge');
      const render = () => {
        const count = state.count;
        row.hidden = !state.show;
        if (board) {
          window.MathQuizWorkedModels.paintBoard(board, state.show ? count : 0);
          previous.hidden = count === 0;
          previous.disabled = count === 1;
          if (count) list.setAttribute('aria-label', translate(c, 'Step ' + Math.min(count,steps.length-1) + ' of ' + (steps.length-1), '第' + Math.min(count,steps.length-1) + '步，共' + (steps.length-1) + '步'));
          else list.removeAttribute('aria-label');
          // In step mode keep the active column and its explanation together.
          list.classList.toggle('mq-step-mode', !!(state.show && count));
        }
        for (const [i, step] of steps.entries()) {
          step.toggleAttribute('data-buddy-unrevealed', state.show && count > 0 && (i >= count || (board && i < Math.min(count,steps.length - 1) - 1)));
        }
        all.hidden = count === 0;
        if (challenge) challenge.hidden = !state.show || count !== steps.length;
        let label = translate(c, `Learn with ${state.name}`, `和${state.name}一起學`);
        if (count === steps.length) label = translate(c, 'Start again', '從頭再看');
        else if (count === steps.length - 1) label = translate(c, 'Show answer', '顯示答案');
        else if (count > 0) label = translate(c, 'Show next step', '顯示下一步');
        if (advance.textContent !== label) advance.textContent = label;
      };
      const reveal = count => {
        state.count = count;
        render();
        guideMotion(portrait, count === steps.length);
        const step = steps[state.count - 1].textContent;
        status.textContent = state.count === steps.length ? (board ? steps.at(-2).textContent + ' ' + step : step) :
          translate(c, `Step ${state.count} of ${steps.length - 1}. ${step}`, `第${state.count}步，共${steps.length - 1}步。${step}`);
      };
      advance.onclick = () => {
        // The last exchange already completes the result row. Reveal the answer with it.
        const next = state.count === steps.length ? 1 : state.count + 1;
        reveal(board && next === steps.length - 1 ? steps.length : next);
      };
      all.onclick = () => {
        state.count = 0;
        render();
        advance.focus();
        status.textContent = translate(c, 'All steps shown.', '已顯示全部步驟。');
      };
      if (board) {
        previous.onclick = () => {
          reveal(Math.max(1,Math.min(state.count,steps.length - 1) - 1));
          if(previous.disabled)advance.focus();
        };
        row.append(portrait, previous, advance, all, status);
      } else row.append(portrait, advance, all, status);
      list.before(row);
      if (challenge) answer.after(challenge);
      guide = {state, portrait, render, start() {
        if (!state.count) reveal(1);
        advance.focus();
      }};
      guides.set(example, guide);
    }
    guide.state.show = show;
    guide.state.name = name;
    if (!show) guide.state.count = 0;
    paintArtwork(guide.portrait, artwork);
    guide.render();
  }

  function showHint(example, c) {
    const focus = window.MathQuizLearnerFocus?.current;
    const current = focus ? (focus.all ? null : document.querySelector(`.mq-focus-card[data-focus-index="${focus.index}"]`)) :
      document.querySelector('main :is(.learn-question, article[id^="item-"])');
    const hint = [...(current?.querySelectorAll('details > summary') || [])].find(
      label => label.textContent.trim() === translate(c, 'Hint', '提示')
    );
    if (hint) {
      hint.parentElement.open = true;
      hint.focus();
      return;
    }
    example.open = true;
    const guide = guides.get(example);
    if (guide) guide.start();
    else example.querySelector('summary').focus();
  }

  function paintTurn(c, show, artwork) {
    const turn = document.querySelector('.mq-your-turn');
    const example = turn?.previousElementSibling;
    if (!example?.matches('.mq-worked-example')) return;
    const stage = new URLSearchParams(location.search).get('stage');
    if (stage === 'learn') return;

    let row = turn.nextElementSibling;
    if (!row?.matches('.buddy-turn')) {
      row = make('div', 'buddy-turn');
      const addition = example.dataset.workedExample === 'p2-carry';
      const tip = addition ?
        translate(c, 'Which column will you start with?', '你會先算哪一位？') :
        translate(c, 'What will you try first?', '你會先試哪一步？');
      const portrait = make('span', 'buddy-turn-portrait');
      portrait.setAttribute('aria-hidden', 'true');
      const hint = make('button', 'buddy-turn-hint', translate(c, 'Ask your buddy', '問問伙伴'));
      hint.onclick = () => showHint(example, c);
      row.append(portrait, make('p', '', tip), hint);
      turn.after(row);
    }
    paintArtwork(row.firstElementChild, artwork);
    row.hidden = !show;
  }

  function paint(c, artwork, name, refresh) {
    const show = visible(c);
    document.body.toggleAttribute('data-buddy-quiet', !show);
    if(buddyContext && (buddyContext.slot!==c.slot || buddyContext.test!==c.test)) retries.clear();
    buddyContext = c;
    if (currentArt !== artwork || !show) {
      pendingMotion?.disconnect();
      document.querySelectorAll('.buddy-response').forEach(old => old.remove());
    }
    currentArt = show ? artwork : '';
    paintHome(c, show, artwork, refresh);
    const setting = document.querySelector('.badge-hero > div, .mq-more, .mq-unified-more');
    paintSetting(setting, c, show, refresh);
    paintProfile(c, show);
    paintGuide(document.querySelector('.mq-worked-example'), c, show, artwork, name);
    paintTurn(c, show, artwork);
  }

  function paintRewardBadges(list, status, c, ids, pin, onPin) {
    const existing = new Map([...list.children].map(item => [item.dataset.badge, item]));
    for (const id of ids) {
      const badge = window.MathQuizBadgeData.badges.find(entry => entry.id === id);
      if (!badge) continue;
      const name = translate(c, ...badge.name);
      let item = existing.get(id);
      if (!item) {
        item = make('li', 'buddy-new-badge');
        item.dataset.badge = id;
        const seal = make('span', 'buddy-new-badge-seal');
        seal.innerHTML = window.MathQuizBadgeData.seal(id, true);
        item.append(seal, make('span', '', name), make('button'));
        list.append(item);
      }
      existing.delete(id);
      const button = item.lastElementChild;
      const wearing = id === pin;
      const label = wearing ? translate(c, 'On buddy', '已別在伙伴身上') : translate(c, 'Pin to buddy', '別在伙伴身上');
      if (button.textContent !== label) button.textContent = label;
      button.setAttribute('aria-label', `${label} · ${name}`);
      button.setAttribute('aria-disabled', String(wearing));
      button.onclick = () => {
        if (wearing) return;
        status.textContent = onPin(id) ? translate(c, 'Badge pinned to your buddy.', '已把徽章別在伙伴身上。') :
          translate(c, 'Could not save the badge choice.', '未能儲存徽章設定。');
      };
    }
    for (const item of existing.values()) item.remove();
    list.hidden = !list.children.length;
    if (list.hidden) status.textContent = '';
  }

  function paintReward(main, c, artwork, reward, refresh, pin, onPin) {
    if (!main) return;
    let row = main.querySelector('.buddy-earned');
    if (!reward) {
      row?.remove();
      return;
    }
    if (!row) {
      row = make('div', 'buddy-earned');
      const art = make('span', 'buddy-reward-portrait');
      art.setAttribute('aria-hidden', 'true');
      const status = make('span');
      status.setAttribute('role', 'status');
      const button = make('button', '', translate(c, 'High five!', '擊掌！'));
      const badges = make('ul', 'buddy-new-badges');
      badges.setAttribute('aria-label', translate(c, 'New badges', '新徽章'));
      const saved = make('p', 'buddy-reward-pin-status');
      saved.setAttribute('role', 'status');
      row.append(art, status, button, badges, saved);
      const next = main.querySelector('#next-action');
      if (next?.textContent.trim()) next.before(row);
      else main.querySelector('h1')?.after(row);
    }
    const [art, status, button, badges, saved] = row.children;
    if (lastArtwork.get(art) !== artwork) styleBuddy(art, true);
    paintArtwork(art, artwork);
    const message = reward.celebrated ? translate(c, 'Nice teamwork!', '合作得好！') :
      reward.added ? translate(c, 'You finished a practice set!', '你完成了練習！') :
        translate(c, 'You earned a badge!', '你獲得了徽章！');
    const text = reward.added ? `${message} +${reward.added} ★` : message;
    if (status.textContent !== text) status.textContent = text;
    button.setAttribute('aria-disabled', String(reward.celebrated));
    button.onclick = () => {
      if (reward.celebrated) return;
      reward.celebrated = true;
      refresh();
    };
    paintRewardBadges(badges, saved, c, reward.ids, pin, onPin);
  }

  function pinKey(c) {
    return 'mathquiz-buddy-pin-' + (c.test ? 'test-' : '') + 'v1-' + c.slot;
  }

  function pinned(c, readEarned) {
    if (c.blocked) return '';
    try {
      const id = localStorage.getItem(pinKey(c));
      return id && Object.hasOwn(readEarned(), id) ? id : '';
    } catch {
      return '';
    }
  }

  function savePin(c, id, earned) {
    if (c.blocked || (c.test && !c.testEnabled) || (id && !Object.hasOwn(earned, id))) return false;
    try {
      if (id) localStorage.setItem(pinKey(c), id);
      else localStorage.removeItem(pinKey(c));
      return true;
    } catch {
      return false;
    }
  }

  function pinArtwork(artwork, id, fullBody = false) {
    if (!id) return artwork;
    const placement = fullBody ? 'translate(50 87) scale(.24)' : 'translate(65 61) scale(.29)';
    const pin = window.MathQuizBadgeData.seal(id, true)
      .replace(/^<svg[^>]* style="([^"]*)"[^>]*>/, `<g data-buddy-pin="${id}" transform="${placement}" style="$1">`)
      .replace(/<\/svg>$/, '</g>');
    return artwork.replace('</svg>', pin + '</svg>');
  }

  function badgePicker(c, earned, pin, href, onChange) {
    const section = make('div', 'buddy-badge-picker');
    const link = make('a', '', translate(c, 'My badges', '我的徽章'));
    link.href = href;
    const badges = window.MathQuizBadgeData.badges.filter(badge => Object.hasOwn(earned, badge.id));
    if (badges.length) {
      const label = make('label', '', translate(c, 'Badge to wear', '佩戴徽章'));
      const select = make('select');
      select.id = 'buddy-pin-select';
      label.htmlFor = select.id;
      select.append(new Option(translate(c, 'No badge', '不佩戴徽章'), ''));
      for (const badge of badges) select.append(new Option(translate(c, ...badge.name), badge.id));
      select.value = pin;
      select.onchange = () => onChange(select.value);
      section.append(label, select);
    }
    section.append(link);
    return section;
  }

  function paintBadgeCards(c, show, pin, onChange) {
    const collection = document.querySelector('#earned-title')?.parentElement;
    if (!collection) return;
    let status = collection.querySelector('.buddy-pin-status');
    if (!status) {
      status = make('p', 'buddy-pin-status');
      status.setAttribute('role', 'status');
      collection.querySelector('#earned-title').after(status);
    }
    status.hidden = !show;
    for (const card of collection.querySelectorAll('.badge-card.is-earned')) {
      const id = card.dataset.badge;
      let button = card.querySelector('.buddy-pin-button');
      if (!button) {
        button = make('button', 'buddy-pin-button');
        button.onclick = () => {
          const next = button.dataset.pinned === 'true' ? '' : id;
          const message = next
            ? translate(c, 'Badge pinned to your buddy.', '已把徽章別在伙伴身上。')
            : translate(c, 'Badge removed from your buddy.', '已從伙伴身上取下徽章。');
          status.textContent = onChange(next) ? message : translate(c, 'Could not save the badge choice.', '未能儲存徽章設定。');
        };
        card.querySelector('.badge-go').after(button);
      }
      const wearing = pin === id;
      button.hidden = !show;
      button.dataset.pinned = String(wearing);
      const name = card.querySelector('h3').textContent;
      const caption = wearing ? translate(c, 'Remove pin', '取下徽章') : translate(c, 'Pin to buddy', '別在伙伴身上');
      button.setAttribute('aria-label', caption + translate(c, ': ', '：') + name);
      if (button.textContent !== caption) button.textContent = caption;
    }
  }

  function bonus(c, id) {
    if (!rewardData?.challenge(id)) return null;
    return challengePanel(c, [id]);
  }

  function challengeLessonHref(c, target) {
    if (!target) return '';
    const [year, lesson] = target;
    const topic = window.MathQuizLearnerCatalog?.[year]?.find(entry => entry.lessons.some(item => item.id === lesson));
    if (!topic) return '';
    const query = new URLSearchParams({lang: c.lang, learner: c.slot, path: topic.id, lesson, stage: 'learn'});
    const current = new URLSearchParams(location.search);
    for (const flag of ['learnTest', 'buddyTest', 'badgeTest', 'buddyStorage', 'badgeStorage']) {
      if (current.has(flag)) query.set(flag, current.get(flag));
    }
    return (year === 1 ? 'learn.html' : `p${year}-learn.html`) + '?' + query;
  }

  function showChallengePicture(host, picture, year) {
    host.hidden = !picture;
    if (!picture) return;
    const shadow = host.shadowRoot || host.attachShadow({mode: 'open'});
    if (host.dataset.year !== String(year)) {
      const sheets = window.MathQuizBuddyLessonQuestions[year].styles.map(href => {
        const sheet = make('link');
        sheet.rel = 'stylesheet';
        sheet.href = href;
        return sheet;
      });
      const style = make('style', '', ':host{display:block;max-width:100%;min-width:0} .mq-example-picture{overflow-x:auto;margin:0} svg,img{max-width:100%;height:auto}');
      const frame = make('div', 'mq-example-picture learn-page mq-site');
      shadow.replaceChildren(...sheets, style, frame);
      host.dataset.year = year;
    }
    shadow.lastElementChild.innerHTML = picture;
  }

  function challengePanel(c, ids) {
    const tr = text => translate(c, ...text);
    const isSet = ids.length > 1;
    const unearned = () => ids.filter(id => !MathQuizBuddy.hasChallenge(id));
    let remaining = isSet ? unearned() : [...ids];
    const section = make('details', 'buddy-bonus');
    const heading = make('summary', '', translate(c, 'Help your buddy spot the mistake', '幫伙伴找出錯處'));
    const reward = make('span');
    heading.append(reward);
    const prompt = make('p', 'buddy-challenge-prompt');
    prompt.tabIndex = -1;
    const picture = make('div', 'buddy-challenge-picture');
    const proposal = make('p', 'buddy-challenge-proposal');
    const options = make('div', 'buddy-bonus-options');
    const feedback = make('p', 'buddy-bonus-feedback');
    feedback.setAttribute('role', 'status');
    const help = make('a', 'buddy-lesson-help', translate(c, 'Learn this lesson', '學習這一課'));
    help.hidden = true;
    const actions = make('div', 'buddy-bonus-options buddy-bonus-navigation');
    const advance = make('button');
    actions.append(advance);
    actions.hidden = true;

    function showReward() {
      const [id] = remaining;
      reward.textContent = id ? (MathQuizBuddy.hasChallenge(id) ?
        translate(c, ' · ★ Earned', ' · ★ 已獲得') : ' · +1 ★') :
        (unearned().length ? '' : translate(c, ' · All stars earned', ' · 已獲得全部星星'));
    }

    function showQuestion() {
      const [id] = remaining;
      const question = rewardData.challenge(id);
      const lessonHref = challengeLessonHref(c, question?.lesson);
      showReward();
      feedback.textContent = '';
      help.hidden = true;
      if (lessonHref) help.href = lessonHref;
      options.replaceChildren();
      options.hidden = !question;
      actions.hidden = Boolean(question);
      showChallengePicture(picture, question?.picture && tr(question.picture), question?.lesson?.[0]);
      proposal.hidden = !question?.proposal;
      if (question?.proposal) {
        proposal.textContent = translate(c, 'My answer is ' + tr(question.proposal) + '. Is that right?',
          '我的答案是 ' + tr(question.proposal) + '。我答得對嗎？');
      }
      if (!question) {
        prompt.textContent = translate(c, 'You finished this set!', '你完成了這組挑戰！');
        advance.textContent = translate(c, 'Try the questions again', '再做挑戰');
        return;
      }
      prompt.textContent = tr(question.claim);
      advance.textContent = remaining.length > 1 ?
        translate(c, 'Next question', '下一題') : translate(c, 'Finish', '完成');
      question.options.forEach((option, index) => {
        const button = make('button', '', Array.isArray(option) ? tr(option) : option);
        button.onclick = () => {
          if (index !== question.answer) {
            help.hidden = !lessonHref;
            feedback.textContent = lessonHref ?
              translate(c, 'Try another answer, or review the worked example.', '再試另一個答案，或重溫示範題。') :
              translate(c, 'Try another answer.', '再試另一個答案。');
            react(feedback, false, "bonus-"+id);
            return;
          }
          help.hidden = true;
          const result = MathQuizBuddy.answerChallenge(id, index);
          const message = !result.ok ?
            translate(c, 'Correct! Your star could not be saved. Try again later.', '答對了！暫時未能儲存星星，請稍後再試。') :
            result.added ? translate(c, 'Nice teamwork! +1 ★', '合作得好！+1 ★') :
              translate(c, 'Correct! You already earned this star.', '答對了！你已獲得這粒星星。');
          feedback.textContent = message + ' ' + tr(question.reason);
          react(feedback, true, "bonus-"+id);
          showReward();
          actions.hidden = !isSet;
        };
        options.append(button);
      });
    }

    advance.onclick = () => {
      if (remaining.length) remaining.shift();
      else remaining = [...ids];
      showQuestion();
      prompt.focus();
    };
    section.append(heading, prompt, picture, proposal, options, feedback);
    if (isSet) section.append(help, actions);
    section.addEventListener('toggle', () => {
      if (isSet && !section.open) {
        remaining = unearned();
        showQuestion();
      } else showReward();
    });
    showQuestion();
    return section;
  }

  async function cardFile(artwork, message) {
    const svg = artwork.replace('var(--mq-ink,#28596a)', '#28596a');
    const image = new Image();
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    await image.decode();
    const canvas = make('canvas');
    canvas.width = 1000;
    canvas.height = 700;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#edf8ee';
    ctx.fillRect(0, 0, 1000, 700);
    ctx.fillStyle = '#fff0ba';
    ctx.beginPath();
    ctx.arc(500, 302, 154, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(image, 348, 150, 304, 304);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#17685a';
    ctx.font = 'bold 40px system-ui, sans-serif';
    ctx.fillText('MathQuiz', 500, 105, 850);
    ctx.fillStyle = '#203e45';
    ctx.font = 'bold 54px system-ui, "Microsoft JhengHei", sans-serif';
    ctx.fillText(message, 500, 550, 860);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('Image export failed');
    return new File([blob], 'mathquiz-stars.png', {type: 'image/png'});
  }

  function milestone(c, artwork, stars) {
    const section = make('details', 'buddy-share');
    const name = translate(c, 'Share milestone', '分享星星里程碑');
    const message = translate(c, 'I earned ' + stars + (stars === 1 ? ' star!' : ' stars!'), '我獲得了 ' + stars + ' 粒星星！');
    const card = make('div', 'buddy-milestone-card');
    const art = make('span', 'buddy-milestone-art');
    art.setAttribute('aria-hidden', 'true');
    paintArtwork(art, artwork);
    card.append(make('p', '', 'MathQuiz'), art, make('p', '', message));

    const actions = make('div', 'buddy-share-actions');
    const download = make('button', '', translate(c, 'Save card', '儲存卡片'));
    const share = make('button', '', translate(c, 'Share card', '分享卡片'));
    const status = make('p', 'buddy-share-status');
    status.setAttribute('role', 'status');
    share.hidden = true;
    download.disabled = true;
    actions.append(download, share);
    section.append(make('summary', '', name), card, actions, status);

    let started = false;
    section.addEventListener('toggle', async () => {
      if (!section.open || started) return;
      started = true;
      status.textContent = '';
      try {
        const file = await cardFile(artwork, message);
        download.onclick = () => {
          const url = URL.createObjectURL(file);
          const link = make('a');
          link.href = url;
          link.download = file.name;
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 10000);
        };
        download.disabled = false;
        const payload = {files: [file]};
        if (navigator.share && navigator.canShare?.(payload)) {
          share.hidden = false;
          share.onclick = async () => {
            try {
              await navigator.share(payload);
            } catch (error) {
              if (error.name !== 'AbortError') status.textContent = translate(c, 'You can save the card to share it.', '你可以先儲存卡片再分享。');
            }
          };
        }
      } catch {
        started = false;
        status.textContent = translate(c, 'Could not make the card. Close this section and try again.', '未能製作卡片，請關閉此部分後再試。');
      }
    });
    return section;
  }

  window.MathQuizBuddyLearning = {react, key, visible, setVisible, paint, paintArtwork, paintReward, pinKey, pinned, savePin, pinArtwork, badgePicker, paintBadgeCards, milestone};
})();
