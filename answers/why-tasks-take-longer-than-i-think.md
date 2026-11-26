# Why do tasks always take longer than I think?

**Short answer:** Because the guess covers the work and skips the starting, switching and finishing. You can't fix the guess by trying harder, but you can measure how far off you usually are and plan with that number.

## Find your own multiplier

1. **Guess before you start.** "Reply to emails: 15 minutes."
2. **Note the real focus time** when it is done. Say 45 minutes.
3. **Divide:** 45 ÷ 15 = **×3**.
4. **Repeat a few times** and take the middle value (the median), not the average.
5. **Plan with it.** Next time you feel "20 minutes", book 20 × 3 = 60.

## Why the median

One wild day, like a "quick email" that ate 4 hours, would drag an average far up. The middle value ignores it.

| Guess | Real | Ratio |
| --- | --- | --- |
| 10 min | 30 min | ×3 |
| 15 min | 30 min | ×2 |
| 10 min | 240 min | ×24 |

Average: ×9.7. Median: **×3**. The median is the one you can plan with.

## It differs by task

Emails may be ×3 while cooking is ×1.2. Keep the multipliers apart per kind of task.

## In the app

"Guess how long it takes" asks for your guess before a sprint, adds up the real focus time on that task, and after a few tasks shows your own multiplier per task. A new guess comes with the planned time already worked out, rounded to 5 minutes.

## Check it yourself

```js
import { guessMultiplier, planFor } from './src/index.js'; // from the repository root

const m = guessMultiplier([
  { guessMinutes: 10, actualMinutes: 30 },
  { guessMinutes: 15, actualMinutes: 30 },
  { guessMinutes: 10, actualMinutes: 240 },
]); // { factor: 3, count: 3 }
planFor(20, m.factor); // 60
```

**Focus Sprint** does this for you on iPhone and Android: [Google Play](https://play.google.com/store/apps/details?id=com.andrii.focus_sprint) · [App Store](https://apps.apple.com/app/id6830184503) · [about the app](https://zhukovskyi.space/apps/focus-sprint/). No account, no ads.

*Focus Sprint is a productivity tool, not a medical device. It does not diagnose or treat ADHD or any other condition. Rules and numbers checked against the app code on 26 Nov 2026.*
