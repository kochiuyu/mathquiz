/* Run with Playwright against a local MathQuiz server:
   node tools/build-buddy-lesson-questions.cjs http://127.0.0.1:3000/
   Set CHROMIUM_EXECUTABLE if using a system Chromium. */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const packs = require('./audit-question-support.cjs');
const {challenges} = require('../buddy-rewards-data.js');

const root = path.join(__dirname, '..');
const languages = ['en', 'zh'];
const curated = new Set(Object.values(challenges).map(question => question.lesson?.[1]));
const lessons = packs.flatMap(({grade, path: topic, lessons}) =>
  lessons.filter(lesson => !curated.has(lesson.id)).map(lesson => ({grade, topic, lesson})));
const pageFor = grade => grade === 1 ? 'learn.html' : `p${grade}-learn.html`;

function imageStyles(grade) {
  const html = fs.readFileSync(path.join(root, pageFor(grade)), 'utf8');
  return [...html.matchAll(/href="((?:learn|p[2-6]-learn|lesson-graphics)\.css[^"]*)"/g)].map(match => match[1]);
}

async function capture(site) {
  const {chromium} = require('playwright');
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_EXECUTABLE});
  const tasks = lessons.flatMap(item => languages.map(lang => ({...item, lang})));
  const result = {};
  let index = 0;
  try {
    await Promise.all(Array.from({length: 5}, async () => {
      const page = await browser.newPage();
      while (index < tasks.length) {
        const {grade, topic, lesson, lang} = tasks[index++];
        const url = new URL(pageFor(grade), site);
        url.search = new URLSearchParams({path: topic, lesson: lesson.id, stage: 'learn', lang, learner: '0', learnTest: '1'});
        const example = page.locator(`[data-worked-example="${lesson.id}"]`);
        let item;
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            await page.goto(url.href, {waitUntil: 'domcontentloaded'});
            item = await example.evaluate(element => {
              const body = element.querySelector('.mq-example-body');
              const picture = body.querySelector('.mq-example-picture').cloneNode(true);
              picture.querySelectorAll('button,input,select,textarea,form,script').forEach(node => node.remove());
              return {
                prompt: body.querySelector('.mq-example-question').textContent,
                answer: body.querySelector('.mq-example-answer').textContent.replace(/^(Answer: |答案：)/, ''),
                reason: [...body.querySelectorAll(':scope > ol > li')].map(node => node.textContent).join(' '),
                picture: picture.innerHTML
              };
            }, {timeout: 10000});
            break;
          } catch (error) {
            if (attempt === 2) throw new Error(`Could not capture ${lesson.id} (${lang})`, {cause: error});
          }
        }
        (result[lesson.id] ??= {})[lang] = item;
      }
      await page.close();
    }));
    return result;
  } finally {
    await browser.close();
  }
}

function changeNumeric(value) {
  return String(value).replace(/-?\d+(?:\.\d+)?/, numeric => String(Number(numeric) + 1));
}

function incorrectAnswer(question, sample) {
  if (question.type === 'choice') {
    const distractor = question.options.find(([id]) => String(id) !== String(question.answer));
    const label = distractor?.[1];
    if (label) return Array.isArray(label) ? label : [label, label];
  }
  if (question.type === 'estimate') return null;
  if (question.visual?.choices || /1 or 2/i.test(sample.en.prompt)) {
    if ([0, 1, 2].includes(question.answer)) {
      return languages.map(() => String(question.answer === 1 ? 2 : 1));
    }
  }
  if (question.type === 'names') return null;
  if (question.type === 'expression') return languages.map(() => question.answer + ' + 1');
  // In an equation, change the right side while keeping the same unknown and left side.
  if (question.type === 'equation') {
    const [left, right] = question.answer.split('=');
    return right && /\d/.test(right) ? languages.map(() => left + '=' + changeNumeric(right)) : null;
  }
  if (question.type === 'clock24') {
    const [hour, minute] = String(question.answer).split(':');
    if (!minute) return null;
    return languages.map(() => hour + ':' + String((Number(minute) + 1) % 60).padStart(2, '0'));
  }
  if (question.type === 'factorlist') {
    return languages.map(() => String(question.answer).split(',').slice(1).join(', '));
  }
  // Alter the first quantity only. For a mixed fraction, change the whole part.
  const first = String(question.answer ?? '').split(',')[0];
  if (!/^-?\d/.test(first)) return null;
  const changed = changeNumeric(first);
  if (changed === first) return null;
  const escape = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const boundary = new RegExp(`(^|[^0-9.])${escape(first)}(?![0-9.])`);
  const alternatives = languages.map(lang => sample[lang].answer.replace(boundary, (_, prefix) => prefix + changed));
  return alternatives.every((answer, i) => answer !== sample[languages[i]].answer) ? alternatives : null;
}

function makeBank(snapshots) {
  const questions = {};
  for (const [index, {grade, lesson}] of lessons.entries()) {
    const sample = snapshots[lesson.id];
    assert(sample?.en?.prompt && sample?.zh?.prompt, lesson.id + ' has bilingual worked prompts');
    const question = lesson.together[0];
    const alternative = index % 2 ? incorrectAnswer(question, sample) : null;
    const proposed = alternative || languages.map(lang => sample[lang].answer);
    const entry = {
      lesson: [grade, lesson.id],
      claim: languages.map(lang => sample[lang].prompt),
      proposal: proposed.map(text => text.trim().replace(/[.。]$/, '')),
      options: [['Yes', '對'], ['No', '不對']],
      answer: alternative ? 1 : 0,
      reason: languages.map((lang, i) => {
        const explanation = question.feedback || question.why;
        const text = (Array.isArray(explanation) && explanation[i]) || sample[lang].reason;
        return lang === 'zh' ? `正確答案：${sample[lang].answer} ${text}` :
          `Correct answer: ${sample[lang].answer} ${text}`;
      })
    };
    const pictures = languages.map(lang => sample[lang].picture.replace(/<button\b[^>]*>[\s\S]*?<\/button>/gi, '').trim());
    for (const picture of pictures) assert(!/<(?:script|iframe|object|embed)\b|\son\w+=/i.test(picture), lesson.id + ' has a static picture');
    if (pictures.some(Boolean)) entry.picture = pictures;
    questions['lesson-' + lesson.id] = entry;
  }
  return questions;
}

async function main() {
  const source = process.argv[2];
  if (!source) throw new Error('Supply the URL of a running local MathQuiz site or a captured question file.');
  const snapshots = /^https?:/.test(source) ? await capture(new URL(source)) : JSON.parse(fs.readFileSync(source, 'utf8'));
  const questions = makeBank(snapshots);
  for (let grade = 1; grade <= 6; grade++) {
    const lines = Object.entries(questions).filter(([, question]) => question.lesson[0] === grade)
      .map(([id, question]) => '  '+JSON.stringify(id)+': '+JSON.stringify(question));
    const sourceText = `/* Generated from the guided lesson examples by tools/build-buddy-lesson-questions.cjs. */
window.MathQuizBuddyLessonQuestions ??= {};
window.MathQuizBuddyLessonQuestions[${grade}] = {
 styles: ${JSON.stringify(imageStyles(grade))},
 questions: {
${lines.join(',\n')}
 }
};
`;
    fs.writeFileSync(path.join(root, `buddy-lesson-questions-p${grade}.js`), sourceText);
  }
  console.log(`Built ${Object.keys(questions).length} bilingual lesson questions.`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
