# 网页版构建说明

这套网页把仓库根目录的 21 章 Markdown 与 44 张配图打包成一个纯静态站点，使用 Vue 3 + Vite，无需后端。

## 本地开发

```bash
cd web
npm install
npm run dev
```

开发服务器默认运行在 `http://localhost:5173/machine-learning-cookbook/`。

## 构建

```bash
cd web
npm run build
```

构建产物直接输出到仓库根目录的 `docs/`，由 GitHub Pages 从 `main` 分支的 `/docs` 目录发布。

## 实现要点

- **内容来源**：`vite.config.js` 中的 `cookbookContent` 插件在构建期读取根目录的 `*.md` 和 `images/*.png`，生成虚拟模块；新增或重命名章节后重新构建即可，无需手工维护目录。
- **Markdown**：`markdown-it` + KaTeX 处理公式（含列表内与中文标点旁的加粗兼容），Mermaid 按需动态加载，支持明暗主题重绘。
- **路由**：使用 hash 路由，适配 GitHub Pages 无 SPA 回退的环境；链接 `#/ch/06` 与 `#/ch/06-k近邻算法与距离度量` 均可访问。
- **主题**：默认跟随系统 `prefers-color-scheme`，手动切换后写入 `localStorage`；可用 `?theme=light` / `?theme=dark` 临时覆盖。

## 目录结构

```
web/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── App.vue                 布局、侧栏、搜索、主题切换
    ├── content.js              章节元数据与分组
    ├── markdown.js             Markdown / KaTeX / Mermaid 渲染管线
    ├── router.js               hash 路由
    ├── store.js                目录与阅读进度状态
    ├── styles.css              淡雅配色、深浅主题、响应式动画
    ├── theme.js                主题识别与持久化
    ├── components/MarkdownView.vue
    └── views/ChapterView.vue
```
