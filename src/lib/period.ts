// Helpers for periods like "Mar 2026 — Aug 2026" or "2025 — now" in src/data/site.ts.
const DASH = /\s[—–]\s/;

export const isCurrent = (period: string) => period.endsWith('now');

/** The same period with a short dash, as shown on the page. */
export const formatPeriod = (period: string) => period.replace(DASH, ' – ');

/** From the start of the first period to the end of the last one. */
export const joinPeriods = (first: string, last: string) =>
  `${first.split(DASH)[0]} – ${last.split(DASH).at(-1)}`;
