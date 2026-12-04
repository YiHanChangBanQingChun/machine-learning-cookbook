import { chapters, readme, images, base } from 'virtual:cookbook-content'

export { chapters, readme, images, base }

export const byId = Object.fromEntries(chapters.map((c) => [c.id, c]))

export const overview = {
  id: 'README',
  num: 0,
  title: '总览与学习路线',
  h1: '机器学习教程总览',
  excerpt: '三条主线、阅读顺序与材料来源：先建立地图，再逐章深入。',
  content: readme,
}

export const groups = [
  { label: '开始之前', ids: ['README'] },
  { label: '基础与评估', range: [1, 3] },
  { label: '经典机器学习', range: [4, 9] },
  { label: '神经网络与深度学习', range: [10, 13] },
  { label: '表示学习与专题', range: [14, 17] },
  { label: '实验、遥感与实践', range: [18, 20] },
]

export const allDocs = [overview, ...chapters]

// 同时接受完整 id（06-k近邻算法与距离度量）与短编号（06）
export function resolveId(raw) {
  if (!raw || raw === 'README') return 'README'
  if (byId[raw]) return raw
  return chapters.find((c) => c.num === Number(raw))?.id || raw
}

export function groupDocs(query = '') {
  const q = query.trim().toLowerCase()
  const match = (doc) =>
    !q ||
    doc.title.toLowerCase().includes(q) ||
    String(doc.num).padStart(2, '0').includes(q) ||
    doc.excerpt.toLowerCase().includes(q)

  return groups
    .map((g) => ({
      label: g.label,
      docs: g.range
        ? chapters.filter((c) => c.num >= g.range[0] && c.num <= g.range[1] && match(c))
        : [overview].filter(match),
    }))
    .filter((g) => g.docs.length)
}

export function nextDoc(id) {
  const idx = allDocs.findIndex((d) => d.id === id)
  return idx < 0 ? overview : allDocs[Math.min(idx + 1, allDocs.length - 1)]
}

export function prevDoc(id) {
  const idx = allDocs.findIndex((d) => d.id === id)
  return idx <= 0 ? null : allDocs[idx - 1]
}
