// The simple rules behind Focus Sprint (https://zhukovskyi.space/apps/focus-sprint/),
// ported from the app's own code. Plain functions, no dependencies.

/** The built-in sprint lengths, minutes of focus and of break. */
export const PRESETS = Object.freeze({
  just5: Object.freeze({ minutes: 5, breakMinutes: 2 }),
  micro: Object.freeze({ minutes: 10, breakMinutes: 2 }),
  classic: Object.freeze({ minutes: 25, breakMinutes: 5 }),
  deep: Object.freeze({ minutes: 50, breakMinutes: 10 }),
});

/** A custom sprint can be this short or this long, minutes. */
export const CUSTOM_MIN_MINUTES = 5;
export const CUSTOM_MAX_MINUTES = 90;

/** Break for a custom sprint: a fifth of the focus time, between 2 and 15 minutes. */
export const breakFor = (minutes) => Math.min(15, Math.max(2, Math.round(minutes / 5)));

/** The sprint the app suggests for how charged you feel: 'low', 'okay' or 'high'. */
export function presetForEnergy(energy) {
  // Low energy is the "can't start" day: just 5 minutes, not 10.
  const id = { low: 'just5', okay: 'classic', high: 'deep' }[energy];
  if (!id) throw new RangeError(`energy must be "low", "okay" or "high", got ${energy}`);
  return { id, ...PRESETS[id] };
}

/** Time to get ready (shoes, keys) before the door, minutes. */
export const GET_READY_MINUTES = 10;

/**
 * Whole sprints, with breaks between them, that fit before it is time to get ready to leave.
 * n sprints and n − 1 breaks: n·s + (n − 1)·b ≤ free time.
 * @param {object} o
 * @param {number} o.minutesUntilLeave minutes from now until you have to walk out
 * @param {number} o.sprintMinutes
 * @param {number} o.breakMinutes
 * @param {number} [o.getReadyMinutes] kept free before leaving, 10 by default
 */
export function sprintsThatFit({ minutesUntilLeave, sprintMinutes, breakMinutes, getReadyMinutes = GET_READY_MINUTES }) {
  const free = minutesUntilLeave - getReadyMinutes;
  if (sprintMinutes <= 0 || free < sprintMinutes) return 0;
  return Math.floor((free + breakMinutes) / (sprintMinutes + breakMinutes));
}

/** Real time ÷ guess, rounded to one decimal. Null when either is missing. */
export function guessRatio(actualMinutes, guessMinutes) {
  if (!(actualMinutes > 0) || !(guessMinutes > 0)) return null;
  return Math.round((actualMinutes / guessMinutes) * 10) / 10;
}

/** The middle value: one wild day (a 4-hour "quick email") does not skew it. */
export function median(values) {
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/**
 * Your own multiplier from finished guesses: the median of real ÷ guess.
 * @param {Array<{guessMinutes:number, actualMinutes:number}>} finished
 * @returns {{factor:number, count:number}|null} null until there is one finished guess
 */
export function guessMultiplier(finished) {
  const ratios = finished.map((g) => guessRatio(g.actualMinutes, g.guessMinutes)).filter((r) => r !== null);
  if (!ratios.length) return null;
  return { factor: Math.round(median(ratios) * 10) / 10, count: ratios.length };
}

/** What to plan for a new guess, rounded to 5 minutes, never less than 5. */
export const planFor = (guessMinutes, factor) => Math.max(1, Math.round((guessMinutes * factor) / 5)) * 5;

/** After this much focus in a row the app suggests water and a stretch, minutes. */
export const HYPERFOCUS_MINUTES = 90;
/** A gap shorter than this between sprints is not a real break, minutes. */
export const REST_GAP_MINUTES = 10;
/** A proper break after a long run, minutes. */
export const HYPERFOCUS_BREAK_MINUTES = 15;

/**
 * Minutes of focus logged back to back right before `start`:
 * sprints separated by less than REST_GAP_MINUTES count as one run.
 * @param {Array<{startedAt:Date, endedAt:Date, focusedMinutes:number}>} history
 * @param {Date} start
 */
export function focusRunBefore(history, start) {
  const earlier = history.filter((r) => r.endedAt <= start).sort((a, b) => b.endedAt - a.endedAt);
  let minutes = 0;
  let next = start;
  for (const r of earlier) {
    if (next - r.endedAt >= REST_GAP_MINUTES * 60000) break;
    minutes += r.focusedMinutes;
    next = r.startedAt;
  }
  return minutes;
}

/** True when the run before `start` has reached the hyperfocus mark. */
export const needsLongBreak = (history, start) => focusRunBefore(history, start) >= HYPERFOCUS_MINUTES;

/**
 * Index of a card different from `last`: the same card twice in a row feels broken.
 * @param {number} count cards in the deck
 * @param {() => number} [random] like Math.random
 * @param {number} [last] index of the card shown before
 */
export function drawCard(count, random = Math.random, last) {
  if (count <= 1) return 0;
  let i = Math.floor(random() * count);
  if (i === last) i = (i + 1 + Math.floor(random() * (count - 1))) % count;
  return i;
}
