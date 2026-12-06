/* Pupil-facing buddy controls. Practice and its rewards use the native lesson records. */
(() => {
  'use strict';
  const settingsPrefix = 'mathquiz-buddy-visible-';
  const temporary = new Map();
  const lastArtwork = new WeakMap();
  const profileNames = new WeakMap();
  const guides = new WeakMap();
  let guideSession;
  const bonusQuestions = [
    {
      claim: ['I think 8 + 5 = 12. Which number should I write?', '我覺得 8 + 5 = 12。我應該寫哪個數？'],
      options: ['12', '13', '14'],
      answer: 1,
      reason: ['8 + 2 makes 10. Add the remaining 3 to get 13.', '8 加 2 等於 10，再加餘下的 3，得 13。']
    },
    {
      claim: ['I think 24 × 3 = 612. Which answer should I write?', '我覺得 24 × 3 = 612。我應該寫哪個答案？'],
      options: ['612', '62', '72'],
      answer: 2,
      reason: ['Multiply 20 and 4 by 3 separately, then add 60 and 12.', '把 20 和 4 分別乘 3，再把 60 和 12 相加。']
    },
    {
      claim: ['I think half of 3/4 is 3/2. Which fraction should I write?', '我覺得 3/4 的一半是 3/2。我應該寫哪個分數？'],
      options: ['3/8', '3/4', '3/2'],
      answer: 0,
      reason: ['Half of 3/4 is 3/4 × 1/2, which gives 3/8.', '3/4 的一半是 3/4 × 1/2，得 3/8。']
    }
  ];
  const triangleQuestions = {
    'p3-trianglesides': {
      claim: ['I think a triangle with three equal sides can only be called equilateral. Which names fit?', '我覺得三邊相等的三角形只能叫等邊三角形。哪些名稱合適？'],
      options: [['Equilateral only', '只有等邊'], ['Equilateral and isosceles', '等邊和等腰']],
      answer: 1,
      reason: ['Three equal sides include at least two equal sides, so both names fit.', '三邊相等也符合「最少兩邊相等」，所以兩個名稱都合適。']
    },
    'p3-triangleright': {
      claim: ['I think turning a right-angled triangle makes it lose its right angle. Am I right?', '我覺得把直角三角形轉一轉，直角就會消失。我說得對嗎？'],
      options: [['Yes', '對'], ['No', '不對']],
      answer: 1,
      reason: ['Turning a triangle changes which way it points. Its angles stay the same.', '轉動三角形只會改變它的方向，角的大小不變。']
    },
    'p3-trianglenames': {
      claim: ['I see a right angle and two equal sides. I picked just “right-angled”. Which names fit?', '我看到一個直角和兩條等長邊，只選了「直角」。哪些名稱合適？'],
      options: [['Right-angled only', '只有直角'], ['Isosceles and right-angled', '等腰和直角']],
      answer: 1,
      reason: ['The right angle gives one name. The equal sides give the other.', '直角給它一個名稱，兩條等長邊給它另一個名稱。']
    },
    'p3-trianglefeasibility': {
      claim: ['I think sticks of 4, 6 and 10 units can make a triangle. Can they?', '我覺得長4、6和10單位的小棒可以圍成三角形。可以嗎？'],
      options: [['Yes', '可以'], ['No', '不可以']],
      answer: 1,
      reason: ['4 + 6 equals 10. The two shorter sticks lie flat against the longest one. Their total needs to be greater than 10.', '4 + 6 等於10。兩根較短的小棒只能沿著最長的一根排成直線。它們的長度和要大於10才可以。']
    },
    'p3-maketriangles': {
      claim: ['I drew a right-angled triangle. I think two sides must be equal. Is that always true?', '我畫了一個直角三角形。我覺得一定有兩邊相等。一定是這樣嗎？'],
      options: [['Yes', '是'], ['No', '不是']],
      answer: 1,
      reason: ['A right angle tells us about a corner. A right-angled triangle can have three different side lengths.', '直角說明其中一個角的大小。直角三角形的三條邊可以各有不同的長度。']
    }
  };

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
    if (select && [...select.options].every(option => /^[012345678]$/.test(option.value))) {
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

  function paintHome(c, show, artwork) {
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
    if (show) paintArtwork(portrait, artwork);
    else if (portrait.textContent !== label || portrait.firstElementChild) {
      portrait.textContent = label;
      lastArtwork.delete(portrait);
    }
  }

  function paintArtwork(container, artwork) {
    if (lastArtwork.get(container) === artwork) return;
    container.innerHTML = artwork;
    lastArtwork.set(container, artwork);
  }

  function paintGuide(example, c, show, artwork, name) {
    if (!example) return;
    let guide = guides.get(example);
    if (!guide && !show) return;
    if (!guide) {
      const body = example.querySelector('.mq-example-body');
      const list = body.querySelector('ol');
      const answer = body.querySelector('.mq-example-answer');
      const steps = [...list.children, answer];
      if (steps.length < 2) return;

      const route = [location.href.split('#')[0], c.slot, example.dataset.workedExample].join('|');
      if (guideSession?.route !== route) guideSession = {route, count: 0};
      const state = guideSession;
      const row = make('div', 'buddy-guide');
      const portrait = make('span', 'buddy-turn-portrait');
      portrait.setAttribute('aria-hidden', 'true');
      const advance = make('button');
      const all = make('button', '', translate(c, 'Show all steps', '顯示全部步驟'));
      const status = make('span', 'buddy-guide-status');
      status.setAttribute('role', 'status');
      const challengeData = triangleQuestions[example.dataset.workedExample];
      const challenge = challengeData ? bonus(c, challengeData) : null;
      challenge?.classList.add('buddy-guide-challenge');
      const render = () => {
        const count = state.count;
        row.hidden = !state.show;
        for (const [i, step] of steps.entries()) {
          step.toggleAttribute('data-buddy-unrevealed', state.show && count > 0 && i >= count);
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
        const step = steps[state.count - 1].textContent;
        status.textContent = state.count === steps.length ? step :
          translate(c, `Step ${state.count} of ${steps.length - 1}. ${step}`, `第${state.count}步，共${steps.length - 1}步。${step}`);
      };
      advance.onclick = () => reveal(state.count === steps.length ? 1 : state.count + 1);
      all.onclick = () => {
        state.count = 0;
        render();
        advance.focus();
        status.textContent = translate(c, 'All steps shown.', '已顯示全部步驟。');
      };
      row.append(portrait, advance, all, status);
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
    paintHome(c, show, artwork);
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

  function bonus(c, question = bonusQuestions[Math.floor((c.year - 1) / 2)]) {
    const tr = text => translate(c, ...text);
    const section = make('details', 'buddy-bonus');
    const heading = make('summary', '', translate(c, 'Help your buddy spot the mistake', '幫伙伴找出錯處'));
    const prompt = make('p', '', tr(question.claim));
    const options = make('div', 'buddy-bonus-options');
    const feedback = make('p', 'buddy-bonus-feedback');
    feedback.setAttribute('role', 'status');
    question.options.forEach((option, index) => {
      const button = make('button', '', Array.isArray(option) ? tr(option) : option);
      button.onclick = () => {
        const correct = index === question.answer;
        feedback.textContent = correct ? tr(question.reason) : translate(c, 'Try another answer.', '再試另一個答案。');
      };
      options.append(button);
    });
    section.append(heading, prompt, options, feedback);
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

  window.MathQuizBuddyLearning = {key, visible, setVisible, paint, paintArtwork, paintReward, pinKey, pinned, savePin, pinArtwork, badgePicker, paintBadgeCards, bonus, milestone};
})();
