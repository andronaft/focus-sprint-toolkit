# Focus Sprint toolkit: small tools for a task that won't start

Free, reusable pieces of the **Focus Sprint** app, an ADHD-friendly focus timer: 30 "I'm stuck" cards, 10 everyday tasks broken into five tiny steps, and the simple rules the app runs on. Everything is in 12 languages, works offline and needs no account.

**Get the app:** [Google Play](https://play.google.com/store/apps/details?id=com.andrii.focus_sprint) · [App Store](https://apps.apple.com/app/id6830184503) · [about Focus Sprint](https://zhukovskyi.space/apps/focus-sprint/)
5, 10, 25 and 50-minute sprints, reminders, forgiving streaks and a shield for 3 apps are free. No ads, no account.

[Українською](README.uk.md)

## Stuck right now?

Do only this, for 2 minutes:

> **Write the title. Only the title.**

That is card 8 of 30. [See the whole deck](cards.md), or [draw one at random](https://andronaft.github.io/focus-sprint-toolkit/).

## Quick answers

| Question | Answer |
| --- | --- |
| [I can't make myself start a task. What can I do?](answers/i-cant-start-a-task.md) | Make the start smaller: 5 minutes, one tiny step, permission to stop |
| [How many focus sprints fit before I have to leave?](answers/how-many-focus-sprints-fit-before-i-leave.md) | Keep 10 minutes to get ready, then n sprints need n − 1 breaks |
| [Why do tasks always take longer than I think?](answers/why-tasks-take-longer-than-i-think.md) | Measure real ÷ guess a few times and plan with the median |
| [How long should a focus session be?](answers/how-long-should-a-focus-session-be.md) | 5 minutes on a low day, 25 on an ordinary one, 50 when sharp |
| [How does Focus Sprint block distracting apps?](answers/how-the-app-shield-works.md) | A calm "Not now" pause you can pass on purpose, not a lock |
| [What is Focus Sprint?](answers/what-is-focus-sprint.md) | A focus timer that starts small and keeps you company |

## Five tiny steps for tasks that are hard to start

| | Task | First step |
| --- | --- | --- |
| 🍽️ | [Tidy the kitchen](steps/how-to-start-tidying-the-kitchen.md) | Put all the dishes in the sink |
| 📧 | [Reply to emails](steps/how-to-start-replying-to-emails.md) | Open the inbox, nothing else |
| 🧺 | [Do the laundry](steps/how-to-start-the-laundry.md) | Gather the clothes into one pile |
| ✍️ | [Start an essay or report](steps/how-to-start-an-essay-or-report.md) | Open a new doc and name it |
| 💳 | [Pay the bills](steps/how-to-start-paying-the-bills.md) | Find the bill or open the app |
| 📞 | [Make the call you keep putting off](steps/how-to-make-a-phone-call-you-keep-putting-off.md) | Find the number |
| 🗂️ | [Clear the desk](steps/how-to-start-clearing-your-desk.md) | Take the cups and plates away |
| 🛒 | [Plan the groceries](steps/how-to-plan-the-groceries.md) | Look in the fridge |
| 📚 | [Study for a test](steps/how-to-start-studying-for-a-test.md) | Pick just one topic |
| 🚪 | [Get ready to leave the house](steps/how-to-get-ready-to-leave-the-house.md) | Check when you need to leave |

Each page has all five steps in 12 languages.

## The web page

**[Open the page](https://andronaft.github.io/focus-sprint-toolkit/)** ([source](docs/index.html)). It is one self-contained page with four tools: draw a card, tick off tiny steps, count the sprints that fit before you leave, and check how far off a time guess was. It saves nothing and sends nothing.

## Use the data

```js
import cards from './data/stuck-cards.json' with { type: 'json' };
import steps from './data/task-steps.json' with { type: 'json' };

cards.cards.en[7];         // 'Write the title. Only the title.'
steps.tasks.uk[0].steps;   // ['Зібрати весь посуд у мийку', …]
```

Languages: English, Ukrainian, Spanish, Portuguese, French, German, Italian, Polish, Turkish, Japanese, Korean, Chinese.

## Use the rules

```bash
git clone https://github.com/andronaft/focus-sprint-toolkit.git
cd focus-sprint-toolkit
npm test
```

```js
import { sprintsThatFit, guessMultiplier, planFor, presetForEnergy, drawCard } from './src/index.js';

sprintsThatFit({ minutesUntilLeave: 75, sprintMinutes: 25, breakMinutes: 5 }); // 2
presetForEnergy('low');                                                         // 5 minutes, not 25
planFor(20, 3);                                                                 // 60
```

| Function | What it answers |
| --- | --- |
| `sprintsThatFit({ minutesUntilLeave, sprintMinutes, breakMinutes })` | How many sprints fit before I go, with 10 minutes kept to get ready |
| `presetForEnergy('low' \| 'okay' \| 'high')` | Which sprint length for how I feel |
| `breakFor(minutes)` | The break for a custom sprint |
| `guessRatio`, `guessMultiplier`, `planFor` | How far off my time guesses are, and what to plan instead |
| `focusRunBefore`, `needsLongBreak` | Have I been at it for 90 minutes without a real break? |
| `drawCard(count, random, last)` | A card that is never the same twice in a row |

The functions are ported from the app's code; the leave-time numbers in the tests were printed by the app itself.

## What is not here

The app itself: the timer, Spark, the shield, streaks, widgets and Premium content stay in the app. This repository holds the free texts and the simple maths.

## Ideas and corrections

A step that doesn't work for you, a better card, a translation that sounds off? [Open an issue](../../issues).

## Licence

Code: MIT. Texts and data: CC BY 4.0, credit "Focus Sprint by Dre Dev" with a link to this repository. See [LICENSE](LICENSE).

Focus Sprint is a productivity tool, not a medical device. It does not diagnose or treat ADHD or any other condition.
