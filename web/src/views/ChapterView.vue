<template>
  <article v-if="doc" class="chapter">
    <header class="chapter-hero">
      <div class="chapter-hero__tag">
        <span class="chip chip--accent">{{ doc.id === 'README' ? '导览' : `第 ${pad(doc.num)} 章` }}</span>
        <span class="chip">{{ stats.chars }} 字</span>
        <span v-if="stats.figures" class="chip">{{ stats.figures }} 张配图</span>
        <span v-if="stats.formulas" class="chip">{{ stats.formulas }} 组公式</span>
      </div>
      <h1 class="chapter-hero__title">{{ doc.title }}</h1>
      <p class="chapter-hero__sub">
        {{ doc.id === 'README' ? '先看清地图，再决定从哪一章开始。' : doc.excerpt }}
      </p>
      <div class="chapter-hero__rule"></div>
    </header>

    <MarkdownView :html="body.html" :dark="dark" />

    <nav class="chapter-pager" aria-label="上一章 / 下一章">
      <RouterLink v-if="prev" :to="docLink(prev.id)" class="pager-card pager-card--prev">
        <span class="pager-card__label">← 上一章</span>
        <span class="pager-card__title">{{ prev.title }}</span>
      </RouterLink>
      <div v-else class="pager-card pager-card--empty"></div>
      <RouterLink v-if="next" :to="docLink(next.id)" class="pager-card pager-card--next">
        <span class="pager-card__label">下一章 →</span>
        <span class="pager-card__title">{{ next.title }}</span>
      </RouterLink>
    </nav>
  </article>
</template>

<script setup>
import { computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MarkdownView from '../components/MarkdownView.vue'
import { renderMarkdown } from '../markdown'
import { byId, overview, nextDoc, prevDoc, resolveId } from '../content'
import { setToc, ui } from '../store'
import { theme } from '../theme'

const route = useRoute()
const router = useRouter()
const dark = computed(() => theme.value === 'dark')

const doc = computed(() => {
  const id = resolveId(route.meta.id || route.params.id)
  return id === 'README' ? overview : byId[id]
})

watch(doc, (d) => {
  if (!d) router.replace('/')
})

// 隐藏源文件里的 H1，避免与 hero 区标题重复
const body = computed(() => {
  const src = (doc.value?.content || '').replace(/^#\s+.*\r?\n/, '')
  return renderMarkdown(src)
})

const stats = computed(() => {
  const src = doc.value?.content || ''
  return {
    chars: src.replace(/\s/g, '').length,
    figures: (src.match(/!\[/g) || []).length,
    formulas: (src.match(/\$\$/g) || []).length / 2,
  }
})

const prev = computed(() => (doc.value ? prevDoc(doc.value.id) : null))
const next = computed(() => (doc.value ? nextDoc(doc.value.id) : null))

const pad = (n) => String(n).padStart(2, '0')
const docLink = (id) => (id === 'README' ? '/' : `/ch/${id}`)

let observer = null
function observeHeadings() {
  observer?.disconnect()
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) ui.activeHeading = visible[0].target.id
    },
    { rootMargin: '-80px 0px -70% 0px', threshold: 0 },
  )
  document.querySelectorAll('.markdown-body h2[id], .markdown-body h3[id]')
    .forEach((el) => observer.observe(el))
}

function syncTitle() {
  if (doc.value) document.title = `${doc.value.title} · 机器学习教程`
}

watch(
  () => [doc.value?.id, body.value.html],
  () => {
    setToc(body.value.toc)
    syncTitle()
    nextTick(observeHeadings)
  },
  { immediate: true },
)

onMounted(() => {
  syncTitle()
  nextTick(observeHeadings)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
