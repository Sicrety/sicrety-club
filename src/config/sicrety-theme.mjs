export const THEME_KEY = 'sicrety-theme'
export const normalizeTheme = value => value === 'dark' ? 'dark' : 'light'
export const nextTheme = value => normalizeTheme(value) === 'dark' ? 'light' : 'dark'
export function applyTheme(value, root, storage) {
  const theme = normalizeTheme(value)
  root.dataset.sicretyTheme = theme
  try { storage?.setItem(THEME_KEY, theme) } catch { /* keep current session usable */ }
  return theme
}
