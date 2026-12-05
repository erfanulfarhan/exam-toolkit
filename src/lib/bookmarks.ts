// Questions starred in the practice viewer, listed on the log page. Browser only.

/** A question you starred, kept across papers so the log page can list them. */
export type SavedQuestion = {
  key: string
  question: number
  title: string
  sitting: string
  at: string
}
const BOOKMARKS = 'practice.bookmarks'
export function loadBookmarks(): SavedQuestion[] {
  try {
    const raw = JSON.parse(localStorage.getItem(BOOKMARKS) || '[]')
    return Array.isArray(raw) ? raw : []
  } catch { return [] }
}
export function writeBookmarks(list: SavedQuestion[]) {
  localStorage.setItem(BOOKMARKS, JSON.stringify(list))
  window.dispatchEvent(new Event('practice-log'))
}
