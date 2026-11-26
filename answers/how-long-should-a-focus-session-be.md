# How long should a focus session be?

**Short answer:** As long as your energy allows right now, not as long as a rule says. Focus Sprint uses 5 minutes for a low-energy day, 25 for an ordinary one and 50 when you feel sharp.

## The lengths in Focus Sprint

| Sprint | Focus | Break | For |
| --- | --- | --- | --- |
| Just 5 minutes | 5 min | 2 min | Days when starting feels impossible |
| Micro | 10 min | 2 min | A small task or a warm-up |
| Classic | 25 min | 5 min | The pomodoro length: ordinary work |
| Deep | 50 min | 10 min | When you are already in it |
| Custom (Premium) | 5 to 90 min | a fifth of the focus time, 2 to 15 min | Your own rhythm |

## Energy first

Before a sprint the app asks how charged you feel:

- 🪫 low → 5 minutes
- 🔋 okay → 25 minutes
- ⚡ high → 50 minutes

A low day gets 5 minutes, not 10: the point on such a day is to start at all.

## And when you can't stop

After **90 minutes** of focus in a row the app suggests water and a stretch, with a **15-minute** break. A pause shorter than **10 minutes** between sprints does not count as rest, so three sprints with quick gaps are one long run.

## Check it yourself

```js
import { presetForEnergy, breakFor, needsLongBreak } from './src/index.js'; // from the repository root

presetForEnergy('low'); // { id: 'just5', minutes: 5, breakMinutes: 2 }
breakFor(45);           // 9
```

**Focus Sprint** does this for you on iPhone and Android: [Google Play](https://play.google.com/store/apps/details?id=com.andrii.focus_sprint) · [App Store](https://apps.apple.com/app/id6830184503) · [about the app](https://zhukovskyi.space/apps/focus-sprint/). No account, no ads.

*Focus Sprint is a productivity tool, not a medical device. It does not diagnose or treat ADHD or any other condition. Rules and numbers checked against the app code on 26 Nov 2026.*
