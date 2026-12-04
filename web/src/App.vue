<template>
  <div class="app-shell">
    <div class="progress-bar" :style="{ width: `${ui.progress}%` }"></div>

    <header class="topbar">
      <button
        class="icon-btn menu-btn"
        type="button"
        aria-label="打开章节目录"
        @click="ui.sidebarOpen = !ui.sidebarOpen"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      </button>

      <RouterLink to="/" class="brand" @click="ui.sidebarOpen = false">
        <span class="brand__mark">
          <svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true">
            <path d="M7 9h18M7 16h18M7 23h12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
          </svg>
        </span>
        <span class="brand__text">机器学习教程<small>ML Cookbook</small></span>
      </RouterLink>

      <div class="topbar__spacer"></div>

      <label class="search">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8" />
          <path d="m16 16 4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
        <input v-model="query" type="search" placeholder="搜索章节…" aria-label="搜索章节" />
        <kbd>/</kbd>
      </label>

      <button class="icon-btn" type="button" :aria-label="theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'" @click="toggleTheme">
        <svg v-if="theme === 'dark'" viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
        </svg>
        <svg v-else viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
        </svg>
      </button>

      <a
        class="icon-btn github-link"
        href="https://github.com/YiHanChangBanQingChun/machine-learning-cookbook"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="在 GitHub 上查看源码"
      >
        <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
          <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.3-3.3-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.5 4.9.4.3.7.9.7 1.9v2.7c0 .3.2.6.7.5a9.5 9.5 0 0 0-3-18.5Z" fill="currentColor" />
        </svg>
      </a>
    </header>

    <div v-if="ui.sidebarOpen" class="drawer-mask" @click="ui.sidebarOpen = false"></div>

    <aside class="sidebar" :class="{ 'sidebar--open': ui.sidebarOpen }">
      <div class="sidebar__inner">
        <div class="sidebar__heading">章节目录</div>
        <nav v-for="g in navGroups" :key="g.label" class="nav-group">
          <div class="nav-group__label">{{ g.label }}</div>
          <RouterLink
            v-for="d in g.docs"
            :key="d.id"
            :to="d.id === 'README' ? '/' : `/ch/${d.id}`"
            class="nav-item"
            :class="{ 'nav-item--active': activeId === d.id }"
            @click="ui.sidebarOpen = false"
          >
            <span class="nav-item__num">{{ d.id === 'README' ? '◎' : pad(d.num) }}</span>
            <span class="nav-item__title">{{ d.title }}</span>
          </RouterLink>
        </nav>
        <p v-if="!navGroups.length" class="sidebar__empty">没有匹配的章节</p>
        <div class="sidebar__foot">21 章正文 · 44 张原创配图</div>
      </div>
    </aside>

    <main class="main" @scroll.passive="onScroll">
      <div class="main__inner">
        <RouterView v-slot="{ Component }">
          <Transition name="page" mode="out-in">
            <component :is="Component" :key="route.fullPath" />
          </Transition>
        </RouterView>
        <footer class="site-foot">
          面向遥感与测绘背景的机器学习教程 · 内容按课程 PPT、手写笔记与作业体系整理
        </footer>
      </div>
    </main>

    <aside v-if="ui.toc.length" class="toc">
      <div class="toc__title">本页目录</div>
      <ul>
        <li v-for="h in ui.toc" :key="h.id" :class="['toc__item', `toc__item--h${h.level}`, { 'toc__item--active': ui.activeHeading === h.id }]">
          <a :href="`#${route.path}#${h.id}`" @click.prevent="scrollTo(h.id)">{{ h.text }}</a>
        </li>
      </ul>
    </aside>

    <Transition name="fade">
      <button v-if="ui.progress > 18" class="back-top" type="button" aria-label="回到顶部" @click="scrollTop">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M12 19V5m-6 6 6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </Transition>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { groupDocs, resolveId } from './content'
import { theme, toggleTheme } from './theme'
import { ui } from './store'

const route = useRoute()
const router = useRouter()
const query = ref('')

const navGroups = computed(() => groupDocs(query.value))
const activeId = computed(() => resolveId(route.meta.id || route.params.id))
const pad = (n) => String(n).padStart(2, '0')

function onScroll() {
  const h = document.documentElement
  const max = h.scrollHeight - h.clientHeight
  ui.progress = max > 0 ? Math.min(100, Math.round((h.scrollTop / max) * 100)) : 0
}

function scrollTo(id) {
  router.replace({ path: route.path, hash: `#${id}` })
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onKey(e) {
  if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
    e.preventDefault()
    document.querySelector('.search input')?.focus()
  }
  if (e.key === 'Escape') ui.sidebarOpen = false
}

watch(() => route.fullPath, () => {
  ui.sidebarOpen = false
  onScroll()
})

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  onScroll()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>
