# 🌸 One·一站通 - 山东女子学院新生信息平台

> 第一次遇见你，帮你解决所有校园疑问

一个轻量化的校园信息聚合平台，专注于为新生提供“一站式”校园生活指南。

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📋 功能特性

### 🎯 核心模块

| 模块 | 说明 |
|------|------|
| **入学准备篇** | 到校交通、快递地址、宿舍食堂、校园地图、周边生活 |
| **学习与教务篇** | 必备软件教程、选课指南、成绩计算、学分要求 |
| **校园生活篇** | 第二课堂、志愿服务、社团活动、毕业升学 |
| **互动反馈篇** | 使用指南、内容更新、留言反馈 |

### ✨ 特色功能

- 🔍 **智能搜索** - 输入关键词快速定位内容
- 📋 **一键复制** - 快递地址、链接等关键信息点击即复制
- 📱 **响应式设计** - 手机端和电脑端均可完美访问
- 🎨 **清新界面** - 粉色蓝色搭配，符合女院风格
- 📂 **模块化导航** - Tab 标签页快速切换内容
- ⬆️ **返回顶部** - 便捷的页面导航

## 🚀 快速开始

### 本地运行

1. **下载项目**
   ```bash
   # 如果使用 Git
   git clone https://github.com/你的用户名/sdwu-one.git
   cd sdwu-one
   
   # 或者直接下载 ZIP 文件并解压
   ```

2. **直接打开**
   - 双击 `index.html` 文件
   - 或右键 → 使用浏览器打开

3. **使用本地服务器（推荐）**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (npx)
   npx serve .
   
   # 然后访问 http://localhost:8000
   ```

## 🌐 部署指南

### 方案一：GitHub Pages（免费，推荐）

1. **创建 GitHub 仓库**
   - 登录 [GitHub](https://github.com)
   - 点击右上角 `+` → `New repository`
   - 仓库名称填 `sdwu-one`（可自定义）
   - 选择 `Public`
   - 点击 `Create repository`

2. **上传代码**
   ```bash
   # 进入项目文件夹
   cd sdwu-one
   
   # 初始化 Git（如果是新建）
   git init
   
   # 添加所有文件
   git add .
   
   # 提交
   git commit -m "Initial commit"
   
   # 添加远程仓库（替换为你的仓库地址）
   git remote add origin https://github.com/你的用户名/sdwu-one.git
   
   # 推送
   git branch -M main
   git push -u origin main
   ```

3. **启用 GitHub Pages**
   - 进入仓库 → `Settings` → `Pages`
   - `Source` 选择 `Deploy from a branch`
   - `Branch` 选择 `main`，文件夹选择 `/ (root)`
   - 点击 `Save`
   - 等待 1-2 分钟，你的网站就上线了！
   - 访问地址：`https://你的用户名.github.io/sdwu-one`

### 方案二：Vercel（免费，快速）

1. **注册 Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 使用 GitHub 账号登录

2. **部署项目**
   - 点击 `Add New...` → `Project`
   - 选择 `Import Git Repository`
   - 找到你的仓库，点击 `Import`
   - 直接点击 `Deploy`
   - 等待部署完成，获得免费域名！

3. **自定义域名（可选）**
   - 在项目 Settings → Domains 添加你的域名
   - 按提示配置 DNS 记录

### 方案三：Netlify（免费，拖拽部署）

1. **访问 Netlify**
   - 打开 [netlify.com](https://netlify.com)
   - 登录或注册账号

2. **拖拽部署**
   - 将整个项目文件夹拖拽到 Netlify 主页
   - 立即部署，获得临时域名
   - 可自定义域名

### 方案四：Cloudflare Pages（免费，全球加速）

1. **创建 Cloudflare 账号**
   - 访问 [pages.cloudflare.com](https://pages.cloudflare.com)

2. **连接 Git 仓库**
   - 选择 `Create a project` → `Connect to Git`
   - 授权 GitHub，添加仓库
   - 构建设置保持默认
   - 点击 `Deploy site`

### 方案五：Gitee Pages（国内访问快）

1. **创建码云仓库**
   - 访问 [gitee.com](https://gitee.com)
   - 创建新仓库并上传代码

2. **启用 Gitee Pages**
   - 仓库 → `服务` → `Gitee Pages`
   - 点击 `启动`
   - 获得 `.gitee.io` 免费域名

## 📁 项目结构

```
sdwu-one/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── script.js       # 交互逻辑
└── README.md       # 项目说明
```

## 🎨 界面预览

平台采用粉蓝渐变配色，清新活泼，贴合女院风格：

- 主色调：樱花粉 (#E91E8C) + 天蓝色 (#4A90D9)
- 背景：淡粉、淡蓝渐变
- 卡片式布局，圆角设计
- 简洁易用，适合新生

## 🔧 自定义修改

### 修改配色

编辑 `styles.css`，找到 `:root` 部分：

```css
:root {
    --primary-pink: #E91E8C;      /* 修改主粉色 */
    --primary-blue: #4A90D9;      /* 修改主蓝色 */
    /* ... */
}
```

### 添加新内容

1. 找到对应的模块区域
2. 复制 `faq-item` 模板并修改内容
3. 在 `data-keywords` 属性中添加搜索关键词

```html
<div class="faq-item" data-keywords="关键词1 关键词2">
    <h3 class="faq-q">问题标题</h3>
    <div class="faq-a">
        <!-- 回答内容 -->
    </div>
</div>
```

### 添加新的模块 Tab

1. 在 `.module-tabs` 中添加新按钮
2. 创建对应的 `.tab-content`

## ❓ 常见问题

**Q: 如何添加更多 FAQ？**
A: 复制现有的 `.faq-item`，修改标题和内容即可。

**Q: 如何更新快递地址？**
A: 在搜索框输入"快递"，找到对应内容编辑即可。

**Q: 能做成小程序吗？**
A: 可以，后续可通过 UniApp 等框架转换。

## 📝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📜 许可证

本项目仅供学习交流使用，信息请以学校官方为准。

---

**🌸 让每一站，都遇见更好的你**

*山东女子学院 · One·一站通*
