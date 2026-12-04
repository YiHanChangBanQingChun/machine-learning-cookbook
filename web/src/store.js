import { reactive } from 'vue'

export const ui = reactive({
  toc: [],
  activeHeading: '',
  progress: 0,
  sidebarOpen: false,
})

export function setToc(toc) {
  ui.toc = toc
  ui.activeHeading = toc[0]?.id || ''
}
