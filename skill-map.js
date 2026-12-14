/* Read-only view of the lesson catalogue, bookmarks and native practice records. */
(() => {
  'use strict';
  const catalog = window.MathQuizLearnerCatalog;
  const graphics = window.MathQuizGraphics;
  const navigation = window.MathQuizPupilNav;
  const progress = window.MathQuizBadgeStore;
  const params = new URLSearchParams(location.search);
  const language = params.get('lang') === 'zh' ? 'zh' : 'en';
  const zh = language === 'zh';
  const T = (en, hk) => zh ? hk : en;
  const label = pair => pair[zh ? 1 : 0];
  const esc = value => String(value).replace(/[&<>"']/g, ch =>
    ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[ch]);
  const years = [1, 2, 3, 4, 5, 6];
  const levels = ['easy', 'normal', 'difficult'];
  const formFlags = Object.fromEntries(['learnTest', 'badgeTest', 'buddyTest']
    .filter(key => params.get(key) === '1').map(key => [key, '1']));
  const test = formFlags.learnTest === '1';
  const families = [
    {id: 'number', art: 'count', title: ['Numbers & operations', '數與運算']},
    {id: 'fraction', art: 'fraction', title: ['Fractions, decimals & percentages', '分數、小數與百分數']},
    {id: 'algebra', art: 'algebra', title: ['Algebra', '代數']},
    {id: 'measure', art: 'ruler', title: ['Measurement', '度量']},
    {id: 'shape', art: 'shapes', title: ['Shapes & space', '圖形與空間']},
    {id: 'data', art: 'bars', title: ['Data & graphs', '數據與統計圖']}
  ];
  const familyOverrides = {
    '1:relations': 'number',
    '5:letters': 'algebra',
    '5:equations': 'algebra',
    '5:volume': 'measure',
    '6:equations': 'algebra',
    '6:travel': 'measure'
  };
  const bookmarks = navigation.read();
  const requestedPupil = params.get('learner');
  const pupil = /^[0123456789]$/.test(requestedPupil || '') ? Number(requestedPupil) : bookmarks.active;
  const year = years.includes(Number(params.get('year'))) ? Number(params.get('year')) : bookmarks.year;
  const yearName = n => T('P' + n, '小' + ['', '一', '二', '三', '四', '五', '六'][n]);
  const topics = catalog[year];
  const bookmark = bookmarks.years[year];
  const selected = topics.find(topic => topic.id === params.get('topic')) ||
    topics.find(topic => topic.id === bookmark?.topic) || topics[0];
  const lessonPage = year === 1 ? 'learn.html' : `p${year}-learn.html`;
  const href = (file, extra = {}, hash = '') => file + '?' +
    new URLSearchParams({lang: language, learner: pupil, ...formFlags, ...extra}) + hash;

  function readPractice() {
    try {
      const storage = window.localStorage;
      storage.getItem(navigation.key());
      return new Map(progress.collect(storage, pupil, test).lessons
        .filter(lesson => lesson.year === year)
        .map(lesson => [lesson.id, lesson]));
    } catch {
      return null;
    }
  }

  function model(practice) {
    return topics.map(topic => {
      const lessons = topic.lessons.map(lesson => {
        const record = practice?.get(lesson.id);
        const done = levels.filter(level => record?.levels[level]);
        return {...lesson, done, guided: record?.together === true, current: topic.id === bookmark?.topic && lesson.id === bookmark.lesson};
      });
      return {
        ...topic, lessons,
        practised: lessons.filter(lesson => lesson.done.length > 0).length,
        current: topic.id === bookmark?.topic,
        family: familyOverrides[year + ':' + topic.id] || graphics.spec(year, topic.id).family
      };
    });
  }

  function meter(value, max, description) {
    return `<progress value="${value}" max="${max}" aria-label="${esc(description)}"></progress>`;
  }

  function practiceCount(value, max) {
    return T(`${value} of ${max} lessons practised`, `${max} 課中有 ${value} 課已練習`);
  }

  function topicNode(topic, readable) {
    const target = href('skill-map.html', {year, topic: topic.id}, '#map-detail');
    const active = topic.id === selected.id ? ' aria-current="location"' : '';
    const count = practiceCount(topic.practised, topic.lessons.length);
    return `<li><a class="map-topic" id="map-topic-${esc(topic.id)}" href="${esc(target)}"${active}>
      <span class="map-topic-art" aria-hidden="true">${graphics.topic(year, topic.id)}</span>
      <span class="map-topic-name">${esc(label(topic.title))}</span>
      ${topic.current ? `<span class="map-here">${T('Current topic', '目前主題')}</span>` : ''}
      ${readable ? `<span class="map-topic-progress">${esc(count)}${meter(topic.practised, topic.lessons.length, count)}</span>` : ''}
    </a></li>`;
  }

  function lessonNode(topic, lesson, index, next, readable) {
    const target = lesson.current ? next : href(lessonPage, {path: topic.id, lesson: lesson.id, stage: 'learn'});
    const text = lesson.done.length === 0 && lesson.guided
      ? T('Tried together', '已一起試做')
      : T(`${lesson.done.length} of 3 practice levels`, `已練習 ${lesson.done.length} / 3 級`);
    const steps = levels.map(level => `<i class="${lesson.done.includes(level) ? 'done' : ''}"></i>`).join('');
    const art = window.MathQuizLessonGraphics?.render(lesson.id) || graphics.svg('learn');
    return `<li><a class="map-lesson" href="${esc(target)}"${lesson.current ? ' aria-current="step"' : ''}>
      <div class="map-lesson-top"><span class="map-lesson-number" aria-hidden="true">${index + 1}</span>
        <span class="map-lesson-art" aria-hidden="true">${art}</span>
        ${lesson.current ? `<span class="map-here">${T('You are here', '你的進度在這裏')}</span>` : ''}
      </div>
      <span class="map-lesson-name">${esc(label(lesson.title))}</span>
      ${readable ? `<span class="map-levels" aria-hidden="true">${steps}</span><span class="map-lesson-progress">${esc(text)}</span>` : ''}
    </a></li>`;
  }

  function render() {
    const practice = readPractice();
    const readable = practice !== null;
    const map = model(practice);
    const detail = map.find(topic => topic.id === selected.id);
    const branches = families.map(family => ({
      ...family, topics: map.filter(topic => topic.family === family.id)
    })).filter(family => family.topics.length);
    const total = map.reduce((count, topic) => count + topic.lessons.length, 0);
    const practised = map.reduce((count, topic) => count + topic.practised, 0);
    const destination = navigation.destination(pupil, year, language, formFlags);
    const resume = new URL(destination.href, location.href);
    for (const [key, value] of Object.entries(formFlags)) resume.searchParams.set(key, value);
    const title = T('Skill map', '技能地圖');
    const currentYear = yearName(year);
    const home = href('index.html', {year});
    const topicList = href('index.html', {year}, '#home-topics');
    const otherLanguage = href('skill-map.html', {year, topic: selected.id, lang: zh ? 'en' : 'zh'});
    const showBuddy = window.MathQuizBuddyLearning?.visible({slot: pupil, test}) !== false;
    const pupils = showBuddy ? [T('Fox', '狐狸'), T('Owl', '貓頭鷹'), T('Otter', '水獺'), T('Platypus', '鴨嘴獸'), T('Panda', '熊貓'), T('Tortoise', '陸龜'), T('Rabbit', '兔子'), T('Kangaroo', '袋鼠'), T('Koala', '樹熊'), T('Bear', '棕熊')]
      : [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => T('Pupil ' + n, '學生 ' + n));

    document.documentElement.lang = zh ? 'zh-HK' : 'en';
    document.title = title + ' · MathQuiz';
    document.getElementById('map-skip').textContent = T('Skip to skill map', '跳至技能地圖');
    document.getElementById('map-header').innerHTML = `
      <a class="map-brand" href="${esc(home)}">MathQuiz</a>
      <nav aria-label="${T('Map navigation', '地圖導覽')}">
        <a href="${esc(topicList)}">${T(currentYear + ' topics', currentYear + '主題')}</a>
        <a href="${esc(otherLanguage)}" lang="${zh ? 'en' : 'zh-HK'}">${T('繁體中文', 'English')}</a>
      </nav>
      <label class="map-person">${showBuddy ? T('Learning buddy', '學習伙伴') : T('Pupil', '學生')}
        <select id="map-pupil">${pupils.map((name, slot) => `<option value="${slot}"${slot === pupil ? ' selected' : ''}>${esc(name)}</option>`).join('')}</select>
      </label>`;

    document.getElementById('map-main').innerHTML = `
      <section class="map-intro" aria-labelledby="map-title">
        <div>
          <h1 id="map-title">${title}</h1>
          <nav class="map-years" aria-label="${T('School year', '年級')}">
            ${years.map(n => `<a href="${esc(href('skill-map.html', {year: n}))}"${n === year ? ' aria-current="page"' : ''}>${yearName(n)}</a>`).join('')}
          </nav>
        </div>
        <div class="map-resume">
          <div><p>${bookmark ? T('Last lesson', '上次的課節') : T('First lesson', '第一課')}</p>
          <strong>${esc(label(destination.title))}</strong></div>
          <a href="${esc(resume.href)}">${bookmark ? T('Continue', '繼續') : T('Start', '開始')}</a>
        </div>
      </section>
      <section class="map-tree" aria-labelledby="map-year-title">
        <div class="map-root">
          <h2 id="map-year-title">${T(currentYear + ' skills', currentYear + '技能')}</h2>
          ${readable ? `<p>${esc(practiceCount(practised, total))}</p>${meter(practised, total, practiceCount(practised, total))}`
            : `<p role="status">${T('Progress is unavailable in this browser.', '此瀏覽器暫時未能顯示進度。')}</p>`}
        </div>
        <nav class="map-branch-jumps" aria-label="${T('Skill branches', '技能分類')}">${branches.map(branch =>
          `<a href="#map-branch-${branch.id}" data-mq-family="${branch.id}">${label(branch.title)}</a>`).join('')}</nav>
        <div class="map-branches" style="--branch-count:${branches.length}">
          ${branches.map(branch => `<section class="map-branch" id="map-branch-${branch.id}" data-mq-family="${branch.id}">
            <h3><span aria-hidden="true">${graphics.svg(branch.art)}</span>${label(branch.title)}</h3>
            <ul class="map-topics" role="list">${branch.topics.map(topic => topicNode(topic, readable)).join('')}</ul>
          </section>`).join('')}
        </div>
      </section>
      <section class="map-detail" id="map-detail" data-mq-family="${detail.family}" aria-labelledby="map-detail-title">
        <div class="map-detail-title">
          <div>
            <h2 id="map-detail-title" tabindex="-1">${esc(label(detail.title))}</h2>
            <p>${readable ? esc(practiceCount(detail.practised, detail.lessons.length)) : T('Lessons', '課節')}</p>
          </div>
          <a class="map-return" href="#map-topic-${esc(detail.id)}">${T('Back to map', '返回技能地圖')}</a>
        </div>
        <ol class="map-lessons" role="list">${detail.lessons.map((lesson, index) =>
          lessonNode(detail, lesson, index, resume.href, readable)).join('')}</ol>
      </section>`;

    document.getElementById('map-pupil').onchange = event => {
      location.href = href('skill-map.html', {year, topic: selected.id, learner: event.target.value});
    };
    if (location.hash === '#map-detail') requestAnimationFrame(() => document.getElementById('map-detail-title').focus());
  }

  render();
  addEventListener('pageshow', event => { if (event.persisted) render(); });
})();
