# PomoFlow 对话记录

## 项目概述

**项目名称**：PomoFlow - 番茄钟
**项目路径**：`D:\projects\PomoFlow`
**项目类型**：Web 应用（HTML5 + CSS3 + 原生 JavaScript）
**开发模式**：vibecoding 学习项目

---

## 对话时间线

### 第一轮：初始需求与基础开发

**用户需求**：
根据 `README.md` 中的开发要求创建番茄钟项目，功能包括：
- 25分钟专注/5分钟休息计时
- 任务列表管理（添加、完成、删除）
- 任务统计（已完成/未完成数量）
- 计时完成提示音
- 开始/暂停/重置控制
- localStorage 数据持久化
- 简洁现代设计，#4A90E2 主色调，圆角8px，响应式布局

**实现内容**：
1. 创建 `index.html` - 主页面结构
2. 创建 `style.css` - 样式文件
3. 创建 `script.js` - 核心逻辑

---

### 第二轮：图标与背景色修改

**用户需求**：
1. 设置一个番茄与时钟相结合的图标
2. 背景色改为渐变的淡粉色

**实现内容**：
1. 创建 `favicon.svg` - 番茄时钟图标（红色番茄 + 内部时钟表盘 + 绿色茎叶）
2. 将 `index.html` 头部标题替换为内联 SVG 图标
3. 修改 `style.css` 背景为淡粉色渐变（`#FFF0F3 → #FFE4E8 → #FFF5F7`）

---

### 第三轮：设置面板（语言与配色切换）

**用户需求**：
在界面右上角新增两个选择按钮：
1. 第一个按钮切换中英文
2. 第二个按钮切换页面配色，默认跟随系统，添加蓝色和粉色共四种选项

**实现内容**：
1. 修改 `index.html` 添加右上角设置面板（原生 select 下拉框）
2. 修改 `style.css` 添加设置面板样式
3. 修改 `script.js` 添加：
   - 中英文翻译字典（translations 对象）
   - i18n 国际化函数（t()、applyTranslations()）
   - 主题切换函数（applyTheme()）
   - localStorage 保存/加载语言和主题偏好

---

### 第四轮：自定义下拉组件

**用户需求**：
1. 将语言切换和配色切换按钮改为自定义下拉组件
2. 选项框设置为圆角矩形
3. 配色与功能区背景色一致
4. 浅色/蓝色/粉色主题字体为黑色，深色主题字体为白色

**实现内容**：
1. 修改 `index.html` 将原生 select 替换为自定义 dropdown 组件
2. 修改 `style.css`：
   - 添加 `.custom-dropdown`、`.dropdown-trigger`、`.dropdown-menu`、`.dropdown-item` 样式
   - 圆角矩形设计（菜单 8px，选项 6px）
   - 背景色使用 CSS 变量（`--card-bg`、`--card-bg-alt`）
   - 字体颜色跟随 `--text-color` 自动适配主题
3. 修改 `script.js`：
   - 添加 `setDropdownValue()`、`initDropdown()`、`closeAllDropdowns()` 函数
   - 移除原生 select 事件绑定

---

### 第五轮：蓝色与粉色主题优化

**用户需求**：
蓝色和粉色配色切换后，各功能区背景色也要变为相应配色，不要全是白色

**实现内容**：
修改 `style.css` 主题变量：
- 蓝色主题：`--card-bg: #F0F7FF`，`--card-bg-alt: #E3F0FC`
- 粉色主题：`--card-bg: #FFF5F7`，`--card-bg-alt: #FFE8ED`
- 浅色主题：`--card-bg: #FFFFFF`，`--card-bg-alt: #FFF8F9`
- 深色主题：`--card-bg: #22223B`，`--card-bg-alt: #1E1E36`
- 任务项和统计区域使用 `--card-bg-alt` 实现层次区分

---

### 第六轮：README 文档更新

**用户需求**：
1. 更新 README 文档，说明项目布局和具体功能
2. 添加中英文切换（两个独立文件）
3. 添加开发工具信息

**实现内容**：
1. 重写 `README.md`（中文版）：
   - 添加项目结构、页面布局、功能说明、技术栈、开发工具、使用方式
   - 添加英文版链接
2. 创建 `README_EN.md`（英文版）：
   - 完整英文翻译对应内容
   - 添加中文版链接
3. 开发工具信息：
   - 编辑器：Visual Studio Code
   - AI 助手：OpenCode
   - 模型：Qwen3.6 Plus

---

## 文件清单

| 文件 | 说明 |
|------|------|
| `index.html` | 主页面，包含计时器和任务列表布局 |
| `style.css` | 样式文件，含多主题和响应式设计 |
| `script.js` | 核心逻辑：计时器/任务/国际化/主题切换 |
| `favicon.svg` | 番茄时钟图标 |
| `README.md` | 项目说明文档（中文） |
| `README_EN.md` | 项目说明文档（英文） |
| `CONTEXT.md` | 本对话记录文档 |

---

## 技术要点

### 主题系统
使用 CSS 自定义属性（CSS Variables）实现，通过 `data-theme` 属性切换：
- `light` - 浅色
- `dark` - 深色
- `blue` - 蓝色
- `pink` - 粉色
- `auto` - 跟随系统（通过 `prefers-color-scheme` 检测）

### 国际化（i18n）
- 使用 `data-i18n` 属性标记需要翻译的元素
- 使用 `data-i18n-placeholder` 标记需要翻译的占位符
- 翻译字典存储在 `translations` 对象中

### 数据持久化
- `pomoflow_tasks` - 任务列表
- `pomoflow_lang` - 语言偏好
- `pomoflow_theme` - 主题偏好

### 提示音
使用 Web Audio API 生成三声提示音（800Hz × 2 + 1000Hz × 1），无需外部音频文件。

---

## 项目最终状态

### 功能完整度
- [x] 番茄钟计时器（25分钟专注 / 5分钟休息）
- [x] 开始 / 暂停 / 重置
- [x] 计时完成提示音
- [x] 自动切换模式
- [x] 任务添加 / 完成 / 删除
- [x] 任务统计
- [x] 中英文切换
- [x] 五种主题配色
- [x] 数据持久化
- [x] 响应式设计

### 文件结构
```
PomoFlow/
├── index.html
├── style.css
├── script.js
├── favicon.svg
├── README.md
├── README_EN.md
└── CONTEXT.md
```

---

*文档生成时间：2026-04-07*
