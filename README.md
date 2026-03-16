# Shining-Zhang

静态多页个人网站，围绕“可导航的个人思考宇宙”组织。

## 结构

- `index.html` 首页
- `now.html` 最近在探索什么
- `map.html` 我的星图
- `archive.html` 内容归档
- `trails.html` 思考路径
- `about.html` 关于我
- `connect.html` 留言与合作
- `node.html` 内容节点详情模板
- `assets/js/data.js` 统一内容节点数据与站点配置
- `assets/js/site.js` 公共渲染与交互
- `assets/css/site.css` 全站样式

## 更新方式

日常更新优先改 `assets/js/data.js`，不要直接改页面结构：

1. 新增或修改 `nodes`
2. 更新 `now`、`about`、`connect` 数据
3. 本地预览静态页面
4. 提交并推送到 GitHub Pages

## 预览

直接打开 `index.html` 即可；如果需要更接近线上环境，可在仓库目录启动一个本地静态服务器后预览。
