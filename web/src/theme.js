import { ref, watchEffect } from 'vue'

const KEY = 'mlc-theme'
const media = window.matchMedia('(prefers-color-scheme: dark)')
const stored = localStorage.getItem(KEY)
// 允许用 ?theme=light / ?theme=dark 临时覆盖，便于分享与截图
const forced = new URLSearchParams(location.search).get('theme')

export const theme = ref(
  forced === 'dark' || forced === 'light'
    ? forced
    : stored === 'dark' || stored === 'light'
      ? stored
      : media.matches ? 'dark' : 'light',
)
export const manual = ref(forced === 'dark' || forced === 'light' || stored === 'dark' || stored === 'light')

// 用户没有手动切换过时，跟随系统主题变化
media.addEventListener('change', (e) => {
  if (!manual.value) theme.value = e.matches ? 'dark' : 'light'
})

watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
})

export function toggleTheme() {
  manual.value = true
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  localStorage.setItem(KEY, theme.value)
}
