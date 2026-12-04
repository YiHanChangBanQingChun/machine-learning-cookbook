import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'node:fs'
import path from 'node:path'

// 仓库根目录：web/ 的上一级
const REPO = path.resolve(import.meta.dirname, '..')
const IMAGES = path.join(REPO, 'images')
const BASE = '/machine-learning-cookbook/'

/**
 * 把仓库根目录下的 markdown 与 images 打包进前端。
 * 用虚拟模块而不是 import.meta.glob，避免 Vite 对 web/ 之外的文件访问限制，
 * 同时可以在构建期生成目录、摘要等元数据。
 */
function cookbookContent() {
  const VID = 'virtual:cookbook-content'
  const RESOLVED = '\0' + VID

  return {
    name: 'cookbook-content',
    resolveId(id) {
      if (id === VID) return RESOLVED
    },
    load(id) {
      if (id !== RESOLVED) return null

      const files = fs.readdirSync(REPO)
        .filter((f) => /^\d{2}-.*\.md$/.test(f))
        .sort()

      const chapters = files.map((f) => {
        const content = fs.readFileSync(path.join(REPO, f), 'utf8')
        const id = f.replace(/\.md$/, '')
        const h1 = (content.split('\n').find((l) => l.startsWith('# ')) || '')
          .replace(/^#\s+/, '').trim()
        // 去掉 H1 里残留的「第 N 章」「12.」等前缀，侧栏只显示干净的标题
        const title = h1
          .replace(/^第\s*\d+\s*章[\s　]*/, '')
          .replace(/^\d+(?:\.\d+)?[.、\s　]*/, '') || id.slice(3)
        const excerpt = content
          .replace(/```[\s\S]*?```/g, ' ')
          .replace(/[#$*`>\[\]()|]/g, ' ')
          .replace(/\s+/g, ' ')
          .slice(0, 140)
        return { id, num: Number(id.slice(0, 2)), h1, title, content, excerpt }
      })

      const readme = fs.readFileSync(path.join(REPO, 'README.md'), 'utf8')
      const images = fs.readdirSync(IMAGES).filter((f) => f.endsWith('.png')).sort()

      return [
        `export const base = ${JSON.stringify(BASE)};`,
        `export const chapters = ${JSON.stringify(chapters)};`,
        `export const readme = ${JSON.stringify(readme)};`,
        `export const images = ${JSON.stringify(images)};`,
      ].join('\n')
    },
    generateBundle() {
      for (const f of fs.readdirSync(IMAGES)) {
        if (!f.endsWith('.png')) continue
        this.emitFile({
          type: 'asset',
          fileName: `images/${f}`,
          source: fs.readFileSync(path.join(IMAGES, f)),
        })
      }
      // GitHub Pages 默认用 Jekyll 处理，放一个 .nojekyll 关闭它
      this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' })
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url?.startsWith('/images/')) return next()
        const name = decodeURIComponent(req.url.slice('/images/'.length).split('?')[0])
        const file = path.join(IMAGES, path.basename(name))
        if (fs.existsSync(file)) {
          res.setHeader('Content-Type', 'image/png')
          fs.createReadStream(file).pipe(res)
        } else {
          next()
        }
      })
    },
  }
}

export default defineConfig({
  base: BASE,
  plugins: [vue(), cookbookContent()],
  build: {
    outDir: '../docs',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1200,
  },
})
