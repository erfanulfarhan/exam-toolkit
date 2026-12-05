/**
 * What you did on each day you practised: questions attempted, papers marked
 * complete, mock minutes sat. The streak and the calendar on the log page are
 * read from this. Like the rest of the site it lives in this browser only.
 */

export type Day = {
  /** Questions attempted, counted once per question per day. */
  questions: number
  completed: number
  mockMinutes: number
  /** `${paperKey}#${question}` already counted today, so re-clicks don't inflate it. */
  seen: string[]
}

const STORE = 'practice.activity'

/** The local calendar day, YYYY-MM-DD. */
export function dayKey(d = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function loadActivity(): Record<string, Day> {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE) || '{}')
    return raw && typeof raw === 'object' ? raw : {}
  } catch {
    return {}
  }
}

function update(change: (day: Day) => void) {
  const all = loadActivity()
  const key = dayKey()
  const day = all[key] ?? { questions: 0, completed: 0, mockMinutes: 0, seen: [] }
  change(day)
  all[key] = day
  localStorage.setItem(STORE, JSON.stringify(all))
  window.dispatchEvent(new Event('practice-log'))
}

export function recordQuestion(paper: string, question: number): void {
  const id = `${paper}#${question}`
  const all = loadActivity()
  if (all[dayKey()]?.seen.includes(id)) return
  update((d) => { d.questions += 1; d.seen.push(id) })
}

export function recordCompleted(): void {
  update((d) => { d.completed += 1 })
}

export function recordMock(minutes: number): void {
  if (minutes <= 0) return
  update((d) => { d.mockMinutes += minutes })
}

const active = (d?: Day) => !!d && (d.questions > 0 || d.completed > 0 || d.mockMinutes > 0)

/**
 * Days in a row with some practice. Today not done yet doesn't break it: the
 * streak runs to yesterday until midnight, so a morning visit isn't told it's zero.
 */
export function streak(all = loadActivity()): { current: number; best: number } {
  const days = Object.keys(all).filter((k) => active(all[k])).sort()
  let best = 0
  let run = 0
  let prev: Date | null = null
  for (const k of days) {
    const d = new Date(k + 'T00:00:00')
    run = prev && Math.round((d.getTime() - prev.getTime()) / 86400000) === 1 ? run + 1 : 1
    best = Math.max(best, run)
    prev = d
  }
  let current = 0
  const cursor = new Date()
  if (!active(all[dayKey(cursor)])) cursor.setDate(cursor.getDate() - 1)
  while (active(all[dayKey(cursor)])) {
    current += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return { current, best }
}

/** The last `weeks` weeks, Monday first, oldest column first, for the calendar. */
export function calendar(weeks: number, all = loadActivity()): { key: string; day: Day | null; future: boolean }[][] {
  const today = new Date()
  const start = new Date(today)
  const weekday = (today.getDay() + 6) % 7 // Monday = 0
  start.setDate(today.getDate() - weekday - (weeks - 1) * 7)
  const columns: { key: string; day: Day | null; future: boolean }[][] = []
  for (let w = 0; w < weeks; w++) {
    const col = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(start)
      d.setDate(start.getDate() + w * 7 + i)
      const key = dayKey(d)
      col.push({ key, day: all[key] ?? null, future: d > today })
    }
    columns.push(col)
  }
  return columns
}
