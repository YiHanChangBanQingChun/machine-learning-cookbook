import MarkdownIt from 'markdown-it'
import texmath from 'markdown-it-texmath'
import katex from 'katex'
import anchor from 'markdown-it-anchor'
import { base, byId } from './content'

function slugify(text) {
  const s = String(text)
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\w\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return s || 'section'
}

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: false,
  breaks: false,
})

md.use(texmath, {
  engine: katex,
  delimiters: 'dollars',
  katexOptions: {
    throwOnError: false,
    strict: 'ignore',
    output: 'html',
    macros: {
      '\\R': '\\mathbb{R}',
      '\\argmax': '\\operatorname*{arg\\,max}',
      '\\argmin': '\\operatorname*{arg\\,min}',
    },
  },
})

md.use(anchor, { slugify })

/**
 * 独立的块级公式规则：把单独成行的 $$ ... $$ 直接交给 KaTeX。
 * 不依赖 markdown-it-texmath 的段落切分——后者在 $$ 紧贴正文或位于列表内时会失效。
 */
md.block.ruler.before(
  'fence',
  'katex_block',
  (state, startLine, endLine, silent) => {
    const start = state.bMarks[startLine] + state.tShift[startLine]
    const max = state.eMarks[startLine]
    if (!/^\$\$\s*$/.test(state.src.slice(start, max))) return false
    if (silent) return true

    let next = startLine + 1
    const body = []
    while (next < endLine) {
      const s = state.bMarks[next] + state.tShift[next]
      const e = state.eMarks[next]
      const line = state.src.slice(s, e)
      if (/^\$\$\s*$/.test(line)) break
      body.push(line)
      next++
    }
    if (next >= endLine) return false

    const rendered = katex.renderToString(body.join('\n'), {
      displayMode: true,
      throwOnError: false,
      strict: 'ignore',
      output: 'html',
    })
    const token = state.push('html_block', '', 0)
    token.content = `<div class="math-block">${rendered}</div>\n`
    token.map = [startLine, next + 1]
    state.line = next + 1
    return true
  },
  { alt: ['paragraph', 'reference', 'blockquote', 'list'] },
)

// Mermaid 代码块 → 占位容器，由 MarkdownView 组件在挂载后渲染成 SVG。
// 用 encodeURIComponent 传递源码，避免引号、尖括号破坏 HTML。
const baseFence = md.renderer.rules.fence
md.renderer.rules.fence = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  if (token.info.trim().toLowerCase() === 'mermaid') {
    return (
      '<div class="mermaid-block" data-src="' +
      encodeURIComponent(token.content) +
      '"><div class="mermaid-loading">正在绘制图表…</div></div>'
    )
  }
  return baseFence
    ? baseFence(tokens, idx, options, env, self)
    : self.renderToken(tokens, idx, options)
}

// 站内 .md 链接 → hash 路由；图片补 base 前缀；外链新窗口打开。
const baseLinkOpen = md.renderer.rules.link_open
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  const hrefAttr = token.attrIndex('href')
  let href = hrefAttr >= 0 ? token.attrGet('href') : ''

  if (/^images\//.test(href)) {
    href = base + href
  } else if (/^https?:\/\//i.test(href)) {
    token.attrSet('target', '_blank')
    token.attrSet('rel', 'noopener noreferrer')
  } else {
    // markdown-it 会把中文文件名编码成 %XX，查表前需先解码
    const decoded = decodeURIComponent(href)
    if (/\.md(?:#|$)/.test(decoded)) {
      const [file, hash] = decoded.replace(/^\.\//, '').split('#')
      const id = file.replace(/\.md$/, '')
      const exists = id === 'README' || Boolean(byId[id])
      if (exists) {
        href = (id === 'README' ? '#/' : `#/ch/${id}`) + (hash ? `#${slugify(hash)}` : '')
        token.attrSet('class', 'internal-link')
      }
    }
  }
  token.attrSet('href', href)
  return baseLinkOpen
    ? baseLinkOpen(tokens, idx, options, env, self)
    : self.renderToken(tokens, idx, options)
}

md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  const src = token.attrGet('src') || ''
  if (/^images\//.test(src)) token.attrSet('src', base + src)
  token.attrSet('loading', 'lazy')
  return self.renderToken(tokens, idx, options)
}

// CommonMark 要求 ** 紧邻标点时不算加粗定界符；中文里 **“xxx”** 很常见，
// markdown-it 会把星号原样输出。这里在围栏代码块之外做定点转换。
const OPEN_PUNCT = /^["“"'‘「『（(《〈{\[]/
function preprocess(source) {
  return String(source || '')
    .split(/(```[\s\S]*?```)/g)
    .map((part, i) =>
      i % 2
        ? part
        : part.replace(/\*\*([^*\n]{1,120}?)\*\*/g, (full, inner) =>
            OPEN_PUNCT.test(inner) ? `<strong>${inner}</strong>` : full,
          ),
    )
    .join('')
}

export function renderMarkdown(source) {
  const tokens = md.parse(preprocess(source), {})

  const toc = []
  for (let i = 0; i < tokens.length - 1; i++) {
    const t = tokens[i]
    if (t.type === 'heading_open' && (t.tag === 'h2' || t.tag === 'h3')) {
      toc.push({
        level: Number(t.tag[1]),
        id: t.attrGet('id') || '',
        text: (tokens[i + 1]?.content || '')
          .replace(/[*_`$]/g, '')
          .replace(/\s+/g, ' ')
          .trim(),
      })
    }
  }

  return { html: md.renderer.render(tokens, md.options, {}), toc }
}

export { slugify }
