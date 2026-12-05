# 字色台 · Zisetai

> A tiny in-browser workbench for Chinese typography, type scale, and color palettes.

在浏览器里预览中文（与西文）排版，调节字号 / 行高 / 字距 / 行长，搭建小色板，并导出 CSS 变量或 JSON。纯静态，无需构建。

## 在线演示

https://hoochielin.github.io/zisetai/

## 能做什么

- 切换常见中文字体（Noto Serif / Sans、站酷小薇、马善政、系统宋黑）
- 拖动调节字阶：字号、行高、字距、段落最大宽度
- 左齐 / 两端对齐 / 居中
- 散文、界面短句、标题层级、中英混排等样张，也可自定义
- 左侧色板增删，一键导出 CSS / JSON
- 预览区可直接点进去改字

## 本地使用

打开 `index.html`，或：

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 技术说明

单页 HTML + CSS + JS，字体由 Google Fonts 加载。所有操作都在本地完成，不会上传你的文本或色板。

## 许可

MIT
