# 鲜田集 Vue 3 项目

这是一个基于 Vue 3 和 Vite 的农产品电商首页，页面代码集中在 `src/App.vue`，全局样式在 `src/style.css`。

## 开发

安装依赖：

```bash
npm install
```

启动本地预览：

```bash
npm run dev
```

生成生产构建：

```bash
npm run build
```

运行构建验证：

```bash
npm test
```

## 项目结构

- `index.html`：Vue 应用 HTML 入口
- `src/main.ts`：Vue 挂载入口
- `src/App.vue`：首页组件和页面数据
- `src/style.css`：Tailwind 和全局样式
- `vite.config.ts`：Vite + Vue 构建配置，并保留 Sites 元数据打包
- `.openai/hosting.json`：站点托管项目配置
