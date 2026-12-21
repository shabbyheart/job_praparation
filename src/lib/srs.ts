/**
 * Spaced repetition (Leitner box) — ব্রাউজারের localStorage-এ প্রতিটি কার্ডের অবস্থা রাখে।
 * বক্স ১ → ১ দিন পর, ২ → ৩ দিন, ৩ → ৭ দিন, ৪ → ১৫ দিন, ৫ → ৩০ দিন, ৬ = আয়ত্ত (৬০ দিন পর একবার)।
 */
export interface CardState {
  box: number;
  due: string; // YYYY-MM-DD (local)
  right: number;
  wrong: number;
  last: string;
}
export type Store = Record<string, CardState>;

export const INTERVALS = [0, 1, 3, 7, 15, 30, 60];
export const MASTERED_BOX = 5;

export function today(offset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function daysBetween(a: string, b: string): number {
  const pa = a.split('-').map(Number);
  const pb = b.split('-').map(Number);
  const da = new Date(pa[0], pa[1] - 1, pa[2]).getTime();
  const db = new Date(pb[0], pb[1] - 1, pb[2]).getTime();
  return Math.round((db - da) / 86400000);
}

const key = (subject: string) => `pb-srs-${subject}`;

export function load(subject: string): Store {
  try {
    return JSON.parse(localStorage.getItem(key(subject)) || '{}');
  } catch {
    return {};
  }
}

export function save(subject: string, s: Store) {
  try {
    localStorage.setItem(key(subject), JSON.stringify(s));
  } catch {
    /* storage বন্ধ থাকলে শুধু এই সেশনে কাজ করবে */
  }
}

/** rating: 2 = মনে ছিল, 1 = আংশিক, 0 = পারিনি */
export function rate(s: Store, id: string, rating: 0 | 1 | 2): CardState {
  const t = today();
  const cur = s[id] ?? { box: 0, due: t, right: 0, wrong: 0, last: t };
  let box = cur.box;
  let due: string;
  if (rating === 2) {
    box = Math.min(box + 1, 6);
    due = today(INTERVALS[box]);
    cur.right++;
  } else if (rating === 1) {
    box = Math.max(box, 1);
    due = today(1);
  } else {
    box = 1;
    due = t;
    cur.wrong++;
  }
  const next = { ...cur, box, due, last: t };
  s[id] = next;
  return next;
}

export function isDue(st: CardState | undefined): boolean {
  return !!st && st.due <= today();
}

export function niceDue(due: string): string {
  const d = daysBetween(today(), due);
  if (d <= 0) return 'আজই';
  if (d === 1) return 'আগামীকাল';
  return `${toBn(d)} দিন পর`;
}

export function toBn(n: number | string): string {
  return String(n).replace(/[0-9]/g, (c) => '০১২৩৪৫৬৭৮৯'[Number(c)]);
}

/* টপিক "শেষ করেছি" চিহ্ন */
const doneKey = (subject: string) => `pb-done-${subject}`;
export function loadDone(subject: string): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(doneKey(subject)) || '{}');
  } catch {
    return {};
  }
}
export function saveDone(subject: string, d: Record<string, string>) {
  try {
    localStorage.setItem(doneKey(subject), JSON.stringify(d));
  } catch {
    /* ignore */
  }
}
