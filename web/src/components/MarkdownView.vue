<template>
  <div ref="root" class="markdown-body" v-html="html"></div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue'

const props = defineProps({
  html: { type: String, default: '' },
  dark: { type: Boolean, default: false },
})

const root = ref(null)
let seq = 0
let mermaidLib = null

async function getMermaid() {
  if (!mermaidLib) mermaidLib = (await import('mermaid')).default
  return mermaidLib
}

async function drawAll() {
  if (!root.value) return
  const mermaid = await getMermaid()
  if (!root.value) return
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: props.dark ? 'dark' : 'default',
    themeVariables: {
      fontFamily: 'PingFang SC, Hiragino Sans GB, Microsoft YaHei, sans-serif',
      fontSize: '15px',
      primaryColor: props.dark ? '#243730' : '#e6f0ea',
      primaryBorderColor: props.dark ? '#4e6d61' : '#8fb5a3',
      primaryTextColor: props.dark ? '#e6ebe8' : '#26312d',
      lineColor: props.dark ? '#8aa096' : '#6d887c',
    },
  })

  const blocks = Array.from(root.value.querySelectorAll('.mermaid-block'))
  for (const el of blocks) {
    const code = decodeURIComponent(el.dataset.src || '')
    el.innerHTML = '<div class="mermaid-loading">正在绘制图表…</div>'
    try {
      const { svg } = await mermaid.render(`mlc-mermaid-${++seq}`, code)
      if (el.isConnected) el.innerHTML = svg
    } catch (err) {
      if (el.isConnected) {
        el.innerHTML =
          '<pre class="mermaid-error">图表渲染失败：' +
          String(err?.message || err).replace(/[<>&]/g, '') +
          '</pre>'
      }
    }
  }
}

onMounted(drawAll)
watch(() => [props.html, props.dark], () => nextTick(drawAll))
</script>
