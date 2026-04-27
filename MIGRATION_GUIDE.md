# Matrix Translation 网站迁移指南

## 📋 项目概览

- **当前网站**：www.matrix-t.com（凡科建站商城）
- **新网站**：Astro 静态网站，部署到 EdgeOne Pages
- **年费节省**：698+ 元 → **0 元**

---

## 🚀 第一步：将代码推送到 GitHub

### 1.1 创建 GitHub 仓库

1. 访问 https://github.com/new
2. 仓库名称：`matrix-website`
3. 可见性：Private（推荐）
4. **不要**勾选 Initialize with README
5. 点击 Create repository

### 1.2 推送代码

```bash
cd c:\Users\Administrator\WorkBuddy\20260425080133\matrix-website

git init
git add .
git commit -m "feat: Matrix Translation 官网上线"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/matrix-website.git
git push -u origin main
```

> 替换 `YOUR_USERNAME` 为你的 GitHub 用户名

---

## ☁️ 第二步：部署到 EdgeOne Pages

### 2.1 注册 EdgeOne Pages

1. 访问 https://pages.edgeone.ai
2. 使用 GitHub 账号登录（推荐）
3. 授权 EdgeOne Pages 访问你的 GitHub 仓库

### 2.2 创建项目

1. 点击「创建项目」
2. 选择「从 Git 仓库导入」
3. 选择 `matrix-website` 仓库
4. 构建设置：
   - **构建命令**：`npm run build`
   - **输出目录**：`dist`
   - **Node.js 版本**：18.x 或更高
5. 点击「创建并部署」

### 2.3 等待首次部署完成

首次部署约 1-2 分钟，部署完成后会分配一个 `*.edgeoneapps.com` 的临时域名。

**✅ 此时新网站已经可以通过临时域名访问了！**

---

## 🌐 第三步：绑定自定义域名

### 3.1 在 EdgeOne Pages 添加域名

1. 进入项目设置 → 域名管理
2. 点击「添加自定义域名」
3. 输入：`www.matrix-t.com`
4. 输入：`matrix-t.com`（可选，做301跳转）

### 3.2 修改 DNS 记录

**⚠️ 重要：先确认新网站没问题，再改 DNS！**

登录你的域名管理商（凡科/阿里云/腾讯云等），修改以下 DNS 记录：

| 记录类型 | 主机记录 | 记录值 | TTL |
|---------|---------|--------|-----|
| CNAME | www | EdgeOne Pages 提供的 CNAME 地址 | 600 |
| CNAME | @ | EdgeOne Pages 提供的 CNAME 地址 | 600 |

> EdgeOne Pages 会在添加域名后显示具体的 CNAME 值，类似 `xxxx.edgeonecdn.com`

### 3.3 配置 SSL 证书

EdgeOne Pages 会自动为自定义域名配置免费 SSL 证书，无需手动操作。

### 3.4 DNS 生效等待

DNS 修改后通常 10 分钟 ~ 48 小时生效（大多数情况 10-30 分钟）。

可以用以下命令检查：
```bash
nslookup www.matrix-t.com
```

---

## 🔄 第四步：迁移 ICP 备案

### 重要提示

**ICP 备案需要变更接入商！** 从凡科建站迁移到 EdgeOne Pages 后：

1. **如果域名在阿里云/腾讯云注册**：
   - 需要在腾讯云做「接入备案」（因为 EdgeOne 是腾讯云产品）
   - 登录 https://beian.cloud.tencent.com 提交接入备案
   - 审核周期约 5-20 个工作日

2. **备案期间网站可以正常访问**（接入备案不会导致网站关停）

3. **备案信息保持不变**：
   - 备案号：浙ICP备17019723号-1
   - 主体信息不变，只是接入商变更

---

## ✅ 第五步：取消凡科建站

**在确认以下所有事项后，再取消凡科：**

- [ ] 新网站在 EdgeOne Pages 上正常运行
- [ ] www.matrix-t.com 解析到新网站
- [ ] SSL 证书正常（https:// 可访问）
- [ ] 备案接入迁移已提交
- [ ] 所有页面功能正常
- [ ] 联系表单可以正常发送

确认无误后，联系凡科建站客服取消续费。

---

## 📝 日常维护

### 更新网站内容

1. 修改本地 `matrix-website` 项目中的文件
2. `git add . && git commit -m "update: 更新内容" && git push`
3. EdgeOne Pages 会自动构建部署（约 1 分钟）

### 修改联系方式

编辑 `src/layouts/Layout.astro` 中的页脚信息

### 添加新页面

1. 在 `src/pages/` 下新建 `.astro` 文件
2. 参考现有页面的结构
3. 推送到 GitHub 自动部署

### 添加联系表单后端

当前联系表单的 `action` 是占位符，推荐以下免费方案：

| 方案 | 费用 | 说明 |
|------|------|------|
| **Formspree** | 免费 50 次/月 | 最简单，无需后端 |
| **飞书 Webhook** | 免费 | 提交到飞书群，你已有飞书 |
| **Resend + Cloudflare Workers** | 免费 | 最灵活，已有 Resend 账号 |

---

## 🔧 技术细节

- **框架**：Astro 5.x（静态站点生成）
- **样式**：纯 CSS（无依赖，加载极快）
- **构建输出**：纯 HTML/CSS/JS 静态文件
- **页面数量**：5 页
- **构建大小**：极小（无 JS 框架开销）
- **Lighthouse 预估分数**：95+ 分

---

*最后更新：2026-04-25*
