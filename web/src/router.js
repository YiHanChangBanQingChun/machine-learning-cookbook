import { createRouter, createWebHashHistory } from 'vue-router'
import ChapterView from './views/ChapterView.vue'

const router = createRouter({
  // GitHub Pages 没有 SPA 回退规则，hash 路由最稳妥
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'overview', component: ChapterView, meta: { id: 'README' } },
    { path: '/ch/:id', name: 'chapter', component: ChapterView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) return { el: to.hash, top: 76, behavior: 'smooth' }
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

export default router
