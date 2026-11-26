// Builds the pages from data/: steps/*.md, cards.md and the web page docs/index.html.
// Run: npm run build
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => JSON.parse(readFileSync(new URL(p, root)));
const write = (p, text) => writeFileSync(new URL(p, root), text);
const cards = read('data/stuck-cards.json');
const tasks = read('data/task-steps.json');
const langs = Object.keys(cards.languages);

const PLAY = 'https://play.google.com/store/apps/details?id=com.andrii.focus_sprint';
const IOS = 'https://apps.apple.com/app/id6830184503';
const ABOUT = 'https://zhukovskyi.space/apps/focus-sprint/';
const APP = `**Focus Sprint** puts these steps one tap away, starts a 5-minute sprint and keeps you company while you do them: [Google Play](${PLAY}) · [App Store](${IOS}). No account, no ads. These 10 plans are free in the app.`;
const NOTE = '*Our own texts from the Focus Sprint app, free to reuse with credit (CC BY 4.0). Focus Sprint is a productivity tool, not a medical device. It does not diagnose or treat ADHD or any other condition.*';

// The question each plan answers, and its file name.
const pages = {
  kitchen: ['How do I start tidying the kitchen?', 'how-to-start-tidying-the-kitchen'],
  emails: ['How do I start replying to emails?', 'how-to-start-replying-to-emails'],
  laundry: ['How do I start the laundry?', 'how-to-start-the-laundry'],
  essay: ['How do I start an essay or report?', 'how-to-start-an-essay-or-report'],
  bills: ['How do I start paying the bills?', 'how-to-start-paying-the-bills'],
  call: ['How do I make a phone call I keep putting off?', 'how-to-make-a-phone-call-you-keep-putting-off'],
  desk: ['How do I start clearing my desk?', 'how-to-start-clearing-your-desk'],
  groceries: ['How do I plan the groceries?', 'how-to-plan-the-groceries'],
  study: ['How do I start studying for a test?', 'how-to-start-studying-for-a-test'],
  leave: ['How do I get ready to leave the house on time?', 'how-to-get-ready-to-leave-the-house'],
};

mkdirSync(new URL('steps/', root), { recursive: true });
const en = tasks.tasks.en;
const index = [];
en.forEach((t, n) => {
  const [question, slug] = pages[t.id];
  const others = langs.filter((l) => l !== 'en').map((l) => {
    const x = tasks.tasks[l][n];
    return `<details>\n<summary>${cards.languages[l]}: ${x.title}</summary>\n\n${x.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n</details>`;
  }).join('\n\n');
  write(`steps/${slug}.md`, `# ${question}

**Short answer:** Skip the whole task for now. Take one step small enough to do right away: **${t.steps[0].toLowerCase()}**. Then the next four, one at a time.

## ${t.emoji} ${t.title} in 5 tiny steps

${t.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

## How to use it

- Set a timer for **5 minutes** and do only step 1. When it rings you may stop. Often you will want to keep going.
- One step at a time. Cover the rest of the list if it makes you tired to look at it.
- Stopped after step 2? That still counts. The next start is shorter.
- Still stuck on step 1? Draw an ["I'm stuck" card](../cards.md).

## In other languages

${others}

${APP}

${NOTE}
`);
  index.push(`| ${t.emoji} | [${question}](steps/${slug}.md) | ${t.steps[0]} |`);
});

write('cards.md', `# "I'm stuck" cards: 30 tiny ways into any task

**What this is:** the free starter deck from the Focus Sprint app. When a task will not start, draw one card and do only what it says for 2 minutes. Each card is small, a little silly, and works for any task.

[Draw a card in your browser](docs/index.html) · [JSON](data/stuck-cards.json)

## The deck

${cards.cards.en.map((c, i) => `${i + 1}. ${c}`).join('\n')}

## How to use it

- Draw **one** card. Don't shop for a better one.
- Do it for 2 minutes. A bad start is still a start.
- If the card makes no sense for your task, do the nearest thing that does.

## In other languages

${langs.filter((l) => l !== 'en').map((l) => `<details>\n<summary>${cards.languages[l]}</summary>\n\n${cards.cards[l].map((c, i) => `${i + 1}. ${c}`).join('\n')}\n\n</details>`).join('\n\n')}

**Focus Sprint** deals these cards from the "I'm stuck" button and starts a 2-minute sprint with the one you draw: [Google Play](${PLAY}) · [App Store](${IOS}). No account, no ads. The starter deck is free; a second deck comes with Premium.

${NOTE}
`);

write('steps/README.md', `# Five tiny steps for 10 tasks that are hard to start

Each page is one everyday task broken into five steps small enough to begin right now, in 12 languages.

| | Task | First step |
| --- | --- | --- |
${index.join('\n').replaceAll('](steps/', '](')}

All of them as data: [task-steps.json](../data/task-steps.json).

${NOTE}
`);

// ── The web page ─────────────────────────────────────────────────────────────
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const faq = [
  ['What is Focus Sprint?', 'Focus Sprint is an ADHD-friendly focus timer for iPhone and Android. It gets you going with a 5-minute sprint, keeps you company while you work, and softly pauses the apps that pull you away. No account, no ads.'],
  ['I can\'t start a task. What should I do?', 'Shrink the start. Draw one "I\'m stuck" card and do only what it says for 2 minutes, or take the first of five tiny steps. You are allowed to stop when the timer rings.'],
  ['How many focus sprints fit before I have to leave?', 'Take the minutes until you leave, keep 10 for getting ready, then count sprints with breaks between them: the largest n where n sprints and n − 1 breaks fit.'],
  ['Why do tasks take longer than I think?', 'Most people guess the time for the work itself and forget the starting, switching and finishing. Divide the real time by your guess a few times; the middle value is your own multiplier.'],
  ['Is it free?', 'The cards, steps and tools on this page are free. In the app, 5, 10, 25 and 50-minute sprints, reminders, forgiving streaks and a shield for 3 apps are free; Premium adds more.'],
];
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'SoftwareApplication', name: 'Focus Sprint: ADHD Focus Timer', applicationCategory: 'ProductivityApplication', operatingSystem: 'iOS, Android', url: ABOUT, installUrl: [PLAY, IOS], author: { '@type': 'Organization', name: 'Dre Dev', url: 'https://zhukovskyi.space' }, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, description: 'ADHD focus timer with body doubling: start in 5 minutes. No account, no ads.' },
    { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
};
const template = readFileSync(new URL('tools/page.html', root), 'utf8');
mkdirSync(new URL('docs/', root), { recursive: true });
write('docs/index.html', template
  .replace('<!--LD-->', `<script type="application/ld+json">${JSON.stringify(ld)}</script>`)
  .replace('<!--CARDS-->', cards.cards.en.map((c) => `<li>${esc(c)}</li>`).join('\n          '))
  .replace('<!--TASKS-->', en.map((t) => `<li><strong>${t.emoji} ${esc(t.title)}:</strong> ${t.steps.map(esc).join(' → ')}</li>`).join('\n          '))
  .replace('<!--FAQ-->', faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n        '))
  .replace('/*DATA*/', `const LANGS=${JSON.stringify(cards.languages)};const CARDS=${JSON.stringify(cards.cards)};const TASKS=${JSON.stringify(tasks.tasks)};`)
  .replaceAll('{{PLAY}}', PLAY).replaceAll('{{IOS}}', IOS).replaceAll('{{ABOUT}}', ABOUT));
write('docs/.nojekyll', '');
console.log('built: steps/ (11 files), cards.md, docs/index.html');
