/* Pupil-facing buddy controls. Practice and its rewards use the native lesson records. */
(() => {
  'use strict';
  const settingsPrefix = 'mathquiz-buddy-visible-';
  const temporary = new Map();
  const lastArtwork = new WeakMap();
  const profileNames = new WeakMap();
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
    if (select && [...select.options].every(option => /^[012]$/.test(option.value))) {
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
      portrait.setAttribute('aria-label', translate(c, 'My buddy', '我的伙伴'));
      portrait.setAttribute('aria-haspopup', 'dialog');
      portrait.onclick = () => MathQuizBuddy.open(portrait);
      actions.append(portrait);
    }
    paintArtwork(portrait, artwork);
    portrait.hidden = !show;
  }

  function paintArtwork(container, artwork) {
    if (lastArtwork.get(container) === artwork) return;
    container.innerHTML = artwork;
    lastArtwork.set(container, artwork);
  }

  function showHint(example, c) {
    const current = document.querySelector('.mq-focus-card:not([hidden])');
    const hint = [...(current?.querySelectorAll('details > summary') || [])].find(
      label => label.textContent.trim() === translate(c, 'Hint', '提示')
    );
    const target = hint || example.querySelector('summary');
    if (!target) return;
    target.parentElement.open = true;
    target.focus();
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

  function paint(c, artwork, refresh) {
    const show = visible(c);
    document.body.toggleAttribute('data-buddy-quiet', !show);
    paintHome(c, show, artwork);
    const setting = document.querySelector('.mq-home-hero > div:first-child, .badge-hero > div, .mq-more, .mq-unified-more');
    paintSetting(setting, c, show, refresh);
    paintProfile(c, show);
    paintTurn(c, show, artwork);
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

  function pinArtwork(artwork, id) {
    if (!id) return artwork;
    const pin = window.MathQuizBadgeData.seal(id, true)
      .replace(/^<svg[^>]* style="([^"]*)"[^>]*>/, `<g data-buddy-pin="${id}" transform="translate(65 61) scale(.29)" style="$1">`)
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

  function bonus(c) {
    const question = bonusQuestions[Math.floor((c.year - 1) / 2)];
    const tr = text => translate(c, ...text);
    const section = make('details', 'buddy-bonus');
    const heading = make('summary', '', translate(c, 'Help your buddy spot the mistake', '幫伙伴找出錯處'));
    const prompt = make('p', '', tr(question.claim));
    const options = make('div', 'buddy-bonus-options');
    const feedback = make('p', 'buddy-bonus-feedback');
    feedback.setAttribute('role', 'status');
    question.options.forEach((option, index) => {
      const button = make('button', '', option);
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

  window.MathQuizBuddyLearning = {key, visible, paint, paintArtwork, pinKey, pinned, savePin, pinArtwork, badgePicker, paintBadgeCards, bonus, milestone};
})();
