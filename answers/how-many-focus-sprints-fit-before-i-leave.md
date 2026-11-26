# How many focus sprints fit before I have to leave?

**Short answer:** Take the minutes until you leave, keep 10 for getting ready, then count: n sprints need n − 1 breaks. With 75 minutes and 25-minute sprints with 5-minute breaks, **2 sprints** fit.

## The rule

```
free = minutes until you leave − 10          (shoes, keys, the door)
n    = floor((free + break) / (sprint + break))
```

The extra break in the top line is there because the last sprint needs no break after it.

## Examples

| Time until you leave | 5 min sprints (2 min break) | 10 min (2) | 25 min (5) | 50 min (10) |
| --- | --- | --- | --- | --- |
| 20 min | 1 | 1 | 0 | 0 |
| 35 min | 3 | 2 | 1 | 0 |
| 45 min | 5 | 3 | 1 | 0 |
| 60 min | 7 | 4 | 1 | 1 |
| 70 min | 8 | 5 | 2 | 1 |
| 100 min | 13 | 7 | 3 | 1 |
| 130 min | 17 | 10 | 4 | 2 |

## Why keep 10 minutes

"I leave at 8:40" usually means "I start looking for my keys at 8:40". The app moves the finish line 10 minutes earlier and calls it the "put your shoes on" moment.

## In the app

Type the time you have to leave. Focus Sprint shows the time left as a bar that melts, so there are no sums to do, and tells you how many sprints still fit.

## Check it yourself

```js
import { sprintsThatFit } from './src/index.js'; // from the repository root

sprintsThatFit({ minutesUntilLeave: 75, sprintMinutes: 25, breakMinutes: 5 }); // 2
```

Or use the [planner on the web page](../docs/index.html).

**Focus Sprint** does this for you on iPhone and Android: [Google Play](https://play.google.com/store/apps/details?id=com.andrii.focus_sprint) · [App Store](https://apps.apple.com/app/id6830184503) · [about the app](https://zhukovskyi.space/apps/focus-sprint/). No account, no ads.

*Focus Sprint is a productivity tool, not a medical device. It does not diagnose or treat ADHD or any other condition. Rules and numbers checked against the app code on 26 Nov 2026.*
