# 知序 Demo UI 优化实施计划

> **For agentic workers:** 推荐用 `superpowers:subagent-driven-development`（每个 Task 派一个子代理 + 两阶段评审）或 `superpowers:executing-plans` 逐 Task 执行。所有步骤用 `- [ ]` 复选框跟踪。

**Goal：** 把 6 个演示场景从「能说明功能的简化草图」改造成「与知拾 Web 主产品视觉统一、留白克制、蓝紫品牌色明确、能体现真实产品完整性」的正式演示页面，**不改交互逻辑，只改视觉与版式**。

**Architecture：** 采用「先建地基，再逐场景改造」的策略。第一层是设计令牌地基（`tailwind.config.js` + `index.css` + 共享原子组件），其中关键一步是**令牌重映射**——把 `blue/indigo` 工具类整体映射到品牌蓝紫，从而让 6 个场景里散落的 `blue-*`/`indigo-*` 自动迁移到品牌色，大幅降低逐文件改动量与风险；第二层是逐场景的版式、文案、结构改造（垂直诊断链路、正式对比卡、Demo 说明组件等）。

**Tech Stack：** React 18 + Vite 5 + TailwindCSS 3.4 + framer-motion 11（均已在 `package.json`，**不新增依赖**）。

**参考来源（真实产品设计系统，作为母版）：**
`D:\桌面\zhishi\patchouli-knowledge-kt\zhishi_app\lib\web\core\theme\` 下的
`web_colors.dart` / `web_theme.dart` / `web_shadows.dart` / `web_dimensions.dart`。
本计划的色值、字号、圆角、阴影**直接对齐这些文件**，而非凭空设定。

---

## Global Constraints（全局约束，每个 Task 都隐含遵守）

逐字对齐知拾 Web 主产品（`web_colors.dart` / `web_theme.dart`）：

- **品牌主色（蓝紫）**：`#6366F1`（primary）、hover `#5558E8`、active `#4F46E5`、soft `#EEF2FF`、subtle `#F4F5FF`、渐变终点 `#7C3AED`。品牌渐变 = `linear-gradient(135deg, #6366F1 0%, #7C3AED 100%)`。
- **背景**：页面 `#F7F7FA`，卡片 `#FFFFFF`，浅卡片 `#F9FAFB`，输入框底 `#FAFAFC`。**页面不留纯白铺满**。
- **文字**：主 `#111827`、次 `#6B7280`、辅 `#9CA3AF`。标题要黑（`#111827`），说明可灰但**不灰蒙蒙**。
- **语义色（仅用于状态提示，禁止当装饰）**：success `#22C55E`/soft `#ECFDF3`，warning `#F59E0B`/soft `#FFFBEB`，danger `#EF4444`/soft `#FEF2F2`，info `#3B82F6`/soft `#EFF6FF`。
- **圆角**：大卡片 `18px`（对齐产品 `BorderRadius.circular(18)`），按钮/输入框 `14px`，胶囊标签 `999px`，小 chip `10px`。
- **阴影**：卡片默认 `0 8px 24px rgba(15,23,42,0.05)`；hover `0 12px 32px rgba(15,23,42,0.08)`；品牌 CTA `0 12px 28px rgba(99,102,241,0.18)`。**轻阴影**。
- **字号/字重**：页面大标题 28/700，模块标题 20/600，卡片标题 16/600，正文 14（400/500），辅助说明 13/400，最小 12/400，强调数字 24–32/700。
- **字体**：`Inter, "SF Pro Display", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", -apple-system, sans-serif`。
- **内容容器**：`max-width: 1120px; margin: 0 auto; padding: 64px 32px 72px;`（顶 64 / 底 72）。
- **留白规则**：主内容高度 ≥ 视口 65%；底部留白 ≤ 72px；内容少时用说明/对比/结论填充，**不留空**。
- **渐变限制**：渐变只用于主按钮、卡片头部小区域、重点卡片，**禁止整页大面积渐变**。
- **图标**：禁止 Emoji，统一用线性 SVG 图标；CTA 箭头用排印符 `→` 可保留。
- **不改文案数据语义与交互流程**，仅在 Task 中明确列出的文案做产品化润色。

**关键迁移约束（务必先读）：**
当前 `zx.primary = #1a2744` 被**双重占用**——既是正文颜色（`text-zx-primary`，全项目 27 处）又是 CTA 按钮底色（`bg-zx-primary`，6 处）。迁移策略：
1. 把 `zx.primary` **重定义为 `#111827`（正文/ink）**——所有 `text-zx-primary` 自动变成正确深色文字，无需逐处改。
2. 新增 `zx.brand*` 系列承载品牌色；**仅** 6 处 `bg-zx-primary`（App logo + 5 个场景 CTA，见 Task 3–9）显式改为品牌色/渐变。
3. 在 `tailwind.config.js` 把 `blue` / `indigo` 色阶重映射到品牌蓝紫家族，使所有 `blue-*`/`indigo-*` 自动变品牌色。

---

## 文件结构（先锁定边界）

**新建：**
- `src/components/ui/PageShell.jsx` — 统一页面容器（max-w 1120 / padding / 最小高度 / 可选垂直居中）。
- `src/components/ui/Card.jsx` — 统一白底卡片（圆角 18 / 细边框 / 轻阴影）。
- `src/components/ui/PrimaryButton.jsx` — 统一主按钮（渐变 / 纯色两档）。
- `src/components/ui/Pill.jsx` — 统一胶囊标签（brand/success/warning/danger/neutral）。
- `src/components/ui/DemoNote.jsx` — **Demo 说明组件**（设计稿明确要求，复用于场景一右侧与场景六）。
- `src/components/ui/SectionLabel.jsx` — 统一小节标签。
- `src/components/ui/icons.jsx` — 内联线性 SVG 图标集（替代 emoji）。
- `src/styles/tokens.md` — 设计令牌速查表（给后续维护/前端 Agent 看，纯文档）。

**修改：**
- `tailwind.config.js` — 重写调色板 + 令牌（核心地基）。
- `src/index.css` — body 背景/文字色 + `@layer components` 通用类。
- `index.html` — body class `bg-zx-surface` → `bg-zx-bg`，替换 emoji favicon。
- `src/App.jsx` — TopBar 56px / 品牌进度条 / 统一圆点 / 用 PageShell 包裹 / 页脚统一。
- `src/components/Scene0_Profile.jsx` — 场景一：标题、路径规划 Demo 说明、知序 vs 通用 AI 强对比、留白。
- `src/components/Scene1_ChatAI.jsx` — 场景二：新标题、品牌渐变气泡、当天/一周后正式对比卡、中段结论。
- `src/components/Scene2_KnowledgeMap.jsx` — 场景三：页面标题、令牌统一、留白。
- `src/components/Scene2_Socratic.jsx` — 场景四：标题副标、垂直诊断链路、产品化对话框。
- `src/components/Scene2_ProfileUpdate.jsx` — 场景五：令牌统一、底部结论。
- `src/components/Scene3_Compare.jsx` — 场景六：令牌统一、Demo 说明组件、收尾结论。
- `src/data/profileData.js` — `statusConfig` 语义色对齐产品（#22C55E/#F59E0B/#EF4444）。

**验证方式说明：** 本项目无测试框架（`package.json` 无 test 脚本），因此每个 Task 的「验证」= `npm run build` 必须通过（捕获 JSX/语法错误）+ `npm run dev` 下按该 Task 的**验收清单**逐条目检。这是本项目诚实的验证方式，不虚构测试。

---

## Task 0：准备分支

- [ ] **Step 1：从 main 切出工作分支**

当前在默认分支 `main`，先开分支再改。

```bash
git checkout -b feat/ui-optimization
```

- [ ] **Step 2：基线构建确认**

Run: `npm install && npm run build`
Expected：构建成功，产出 `dist/`。若失败先修复环境，再开始改动。

---

## Task 1：设计令牌地基（tailwind.config.js + index.css + index.html）

**Files:**
- Modify: `tailwind.config.js`（整文件重写）
- Modify: `src/index.css:18-23`（body）+ 末尾追加 `@layer components`
- Modify: `index.html:8`（favicon）、`index.html:11`（body class）

**Interfaces — Produces（后续所有 Task 依赖）：**
- 颜色类：`zx-brand` `zx-brandHover` `zx-brandActive` `zx-brandSoft` `zx-brandSubtle` `zx-brandEnd`、`zx-primary`(#111827) `zx-secondary` `zx-muted`、`zx-bg` `zx-surface` `zx-surfaceSoft` `zx-border` `zx-borderSoft`、`zx-success/-Soft` `zx-warning/-Soft` `zx-danger/-Soft` `zx-info/-Soft`。
- `blue-*` / `indigo-*` 工具类已被重映射到品牌蓝紫（`blue-600→#6366F1`，`indigo-600→#7C3AED`）。
- 圆角：`rounded-zx`(18) `rounded-zx-sm`(14)。
- 阴影：`shadow-zx-card` `shadow-zx-card-hover` `shadow-zx-brand`。

- [ ] **Step 1：重写 `tailwind.config.js`**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── 品牌蓝紫（对齐知拾 WebColors）──
        zx: {
          brand:       '#6366F1',
          brandHover:  '#5558E8',
          brandActive: '#4F46E5',
          brandSoft:   '#EEF2FF',
          brandSubtle: '#F4F5FF',
          brandEnd:    '#7C3AED',
          // 文字（primary 重定义为 ink，修复双重占用）
          primary:   '#111827',
          secondary: '#6B7280',
          muted:     '#9CA3AF',
          // 背景 / 卡片
          bg:         '#F7F7FA',
          bgSubtle:   '#FAFAFC',
          surface:    '#FFFFFF',
          surfaceSoft:'#F9FAFB',
          border:     '#E5E7EB',
          borderSoft: '#EEF0F4',
          // 语义（仅状态提示）
          success: '#22C55E', successSoft: '#ECFDF3',
          warning: '#F59E0B', warningSoft: '#FFFBEB',
          danger:  '#EF4444', dangerSoft:  '#FEF2F2',
          info:    '#3B82F6', infoSoft:    '#EFF6FF',
          // 兼容旧 accent 用法，统一指向品牌
          accent:  '#6366F1',
        },
        // ── 把 blue / indigo 整体映射到品牌蓝紫，自动迁移场景里的 blue-*/indigo-* ──
        blue: {
          50:  '#F4F5FF',
          100: '#EEF2FF',
          200: '#E0E7FF',
          300: '#C7CCFF',
          400: '#9498F4',
          500: '#6366F1',
          600: '#6366F1',
          700: '#5558E8',
          800: '#4F46E5',
          900: '#4338CA',
        },
        indigo: {
          400: '#8B5CF6',
          500: '#7C3AED',
          600: '#7C3AED',
          700: '#6D28D9',
        },
      },
      borderRadius: {
        'zx':    '18px',
        'zx-sm': '14px',
      },
      boxShadow: {
        'zx-card':       '0 8px 24px rgba(15, 23, 42, 0.05)',
        'zx-card-hover': '0 12px 32px rgba(15, 23, 42, 0.08)',
        'zx-brand':      '0 12px 28px rgba(99, 102, 241, 0.18)',
      },
      fontFamily: {
        sans: ['Inter', '"SF Pro Display"', '"PingFang SC"', '"Microsoft YaHei"', '"Noto Sans SC"', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 2：修改 `src/index.css` 的 body（第 18–23 行）**

把：
```css
body {
  font-family: 'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: #1a2744;
  background-color: #f8fafc;
  line-height: 1.6;
}
```
改为：
```css
body {
  font-family: 'Inter', 'SF Pro Display', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: #111827;
  background-color: #F7F7FA;
  line-height: 1.6;
}
```

- [ ] **Step 3：在 `src/index.css` 末尾追加 `@layer components`（通用类，供非组件场景复用）**

```css
@layer components {
  .zx-card {
    @apply bg-zx-surface border border-zx-border rounded-zx shadow-zx-card;
  }
  .zx-card-sm {
    @apply bg-zx-surface border border-zx-border rounded-zx-sm;
  }
  .zx-section-label {
    @apply text-xs font-semibold uppercase tracking-wide text-zx-secondary;
  }
  .zx-card-title {
    @apply text-base font-semibold text-zx-primary;
  }
  .zx-demo-note {
    @apply rounded-2xl border border-zx-brandSoft bg-zx-brandSubtle px-5 py-4;
  }
}
```

- [ ] **Step 4：修改 `index.html`**

第 8 行的 emoji favicon 换成品牌「知」字 SVG：
```html
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='24' fill='%236366F1'/%3E%3Ctext x='50' y='70' font-size='60' fill='white' text-anchor='middle' font-family='sans-serif' font-weight='700'%3E%E7%9F%A5%3C/text%3E%3C/svg%3E" />
```
第 11 行 body class：`bg-zx-surface` → `bg-zx-bg`：
```html
  <body class="bg-zx-bg text-zx-primary antialiased">
```

- [ ] **Step 5：验证**

Run: `npm run build`
Expected：构建通过。
Run: `npm run dev` → 打开页面，目测：背景变浅灰 `#F7F7FA`；进度条/原蓝色元素整体转为蓝紫；正文仍为深色（未变紫）。

- [ ] **Step 6：提交**

```bash
git add tailwind.config.js src/index.css index.html
git commit -m "feat(ui): 建立蓝紫品牌设计令牌地基，对齐知拾 Web 主产品

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Task 2：共享 UI 原子组件（src/components/ui/）

**Files:**
- Create: `src/components/ui/icons.jsx`
- Create: `src/components/ui/PageShell.jsx`
- Create: `src/components/ui/Card.jsx`
- Create: `src/components/ui/PrimaryButton.jsx`
- Create: `src/components/ui/Pill.jsx`
- Create: `src/components/ui/SectionLabel.jsx`
- Create: `src/components/ui/DemoNote.jsx`

**Interfaces — Produces：**
- `<PageShell center?={bool} className?>` — 页面容器。
- `<Card as? className>` — 卡片。
- `<PrimaryButton variant?="gradient"|"solid" {...button}>` — 主按钮。
- `<Pill tone?="brand"|"success"|"warning"|"danger"|"neutral">` — 标签。
- `<SectionLabel>` — 小节标签。
- `<DemoNote title? children>` — Demo 说明卡。
- icons：`CheckIcon CrossIcon AlertIcon LockIcon ArrowRightIcon ClockIcon InfoIcon TargetIcon`（均接收 `className` 控制尺寸/颜色）。

- [ ] **Step 1：创建 `src/components/ui/icons.jsx`**

```jsx
// 内联线性 SVG 图标（替代 emoji）。用 className 控制 w-/h-/text-color。
const Svg = ({ children, className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}
  >
    {children}
  </svg>
)

export const CheckIcon      = (p) => <Svg {...p}><path d="M20 6 9 17l-5-5" /></Svg>
export const CrossIcon      = (p) => <Svg {...p}><path d="M18 6 6 18M6 6l12 12" /></Svg>
export const AlertIcon      = (p) => <Svg {...p}><path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /></Svg>
export const LockIcon       = (p) => <Svg {...p}><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></Svg>
export const ArrowRightIcon = (p) => <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
export const ClockIcon      = (p) => <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>
export const InfoIcon       = (p) => <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></Svg>
export const TargetIcon     = (p) => <Svg {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></Svg>
```

- [ ] **Step 2：创建 `src/components/ui/PageShell.jsx`**

```jsx
// 统一页面容器：max-w 1120 / padding 64-32-72 / 顶栏偏移下的最小高度。
// center=true 时内容垂直居中（用于内容较少、需要居中的页），但不过度居中成 PPT 空页。
export default function PageShell({ children, center = false, className = '' }) {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-zx-bg">
      <div
        className={[
          'mx-auto w-full max-w-[1120px] px-8 pt-16 pb-[72px]',
          center ? 'min-h-[calc(100vh-56px)] flex flex-col justify-center' : '',
          className,
        ].join(' ')}
      >
        {children}
      </div>
    </div>
  )
}
```

- [ ] **Step 3：创建 `src/components/ui/Card.jsx`**

```jsx
export default function Card({ children, className = '', as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={`bg-zx-surface border border-zx-border rounded-zx shadow-zx-card ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
```

- [ ] **Step 4：创建 `src/components/ui/PrimaryButton.jsx`**

```jsx
export default function PrimaryButton({ children, variant = 'gradient', className = '', ...rest }) {
  const base =
    'inline-flex items-center justify-center gap-2 h-11 px-7 rounded-zx-sm ' +
    'font-medium text-sm text-white transition-all duration-200 active:scale-95 ' +
    'disabled:opacity-40 disabled:cursor-not-allowed'
  const styles = {
    gradient: 'bg-gradient-to-r from-zx-brand to-zx-brandEnd shadow-zx-brand hover:brightness-105',
    solid:    'bg-zx-brand hover:bg-zx-brandHover shadow-zx-brand',
  }
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </button>
  )
}
```

- [ ] **Step 5：创建 `src/components/ui/Pill.jsx`**

```jsx
export default function Pill({ children, tone = 'brand', className = '' }) {
  const tones = {
    brand:   'bg-zx-brandSoft text-zx-brandActive',
    success: 'bg-zx-successSoft text-zx-success',
    warning: 'bg-zx-warningSoft text-zx-warning',
    danger:  'bg-zx-dangerSoft text-zx-danger',
    neutral: 'bg-zx-surfaceSoft text-zx-secondary',
  }
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${tones[tone]} ${className}`}>
      {children}
    </span>
  )
}
```

- [ ] **Step 6：创建 `src/components/ui/SectionLabel.jsx`**

```jsx
export default function SectionLabel({ children, className = '' }) {
  return (
    <h3 className={`text-xs font-semibold uppercase tracking-wide text-zx-secondary ${className}`}>
      {children}
    </h3>
  )
}
```

- [ ] **Step 7：创建 `src/components/ui/DemoNote.jsx`**

```jsx
import { InfoIcon } from './icons'

// 设计稿要求的「Demo 说明」组件：解释当前为高度简化演示，真实产品更完整。
export default function DemoNote({ title = 'Demo 说明', children, className = '' }) {
  return (
    <div className={`flex gap-3 zx-demo-note ${className}`}>
      <InfoIcon className="w-4 h-4 mt-0.5 shrink-0 text-zx-brand" />
      <div>
        <div className="text-xs font-semibold text-zx-brandActive mb-1">{title}</div>
        <p className="text-[13px] leading-relaxed text-zx-secondary">{children}</p>
      </div>
    </div>
  )
}
```

- [ ] **Step 8：验证**

Run: `npm run build`
Expected：构建通过（组件未被引用也应通过；Vite 不会因未用导入报错）。

- [ ] **Step 9：提交**

```bash
git add src/components/ui
git commit -m "feat(ui): 新增共享原子组件（PageShell/Card/Button/Pill/DemoNote/图标）

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Task 3：顶栏 + 页脚 + 应用骨架（App.jsx）

**Files:**
- Modify: `src/App.jsx`（TopBar 第 20–64 行；logo 第 27 行；圆点 第 36–47 行；进度条 第 56–60 行；页脚 第 138–141 行）

**Interfaces — Consumes：** `blue-*` 已映射品牌（Task 1）。

**改动要点：**
- 顶栏高度约 56px（现 `py-3` 基本满足），底部进度线用品牌渐变（`from-blue-600 to-indigo-600` 经映射已是 `#6366F1→#7C3AED`，仅确认）。
- logo 方块 `bg-zx-primary` → 品牌 `bg-zx-brand`（这是 6 处 CTA/logo 之一）。
- 场景圆点配色收敛：当前 = 品牌 `bg-zx-brand`，已完成 = 品牌浅 `bg-zx-brandSoft`（不再用绿色，避免「颜色太杂」），未来 = `bg-zx-border`。
- 页脚维持简洁，仅微调文字色到 `text-zx-muted`。

- [ ] **Step 1：logo 方块改品牌色（第 27 行）**

把 `bg-zx-primary` 改为 `bg-zx-brand`：
```jsx
          <div className="w-8 h-8 rounded-lg bg-zx-brand flex items-center justify-center">
```

- [ ] **Step 2：统一场景圆点配色（第 36–47 行的 map 内 className）**

```jsx
            {SCENES.map((scene, i) => (
              <div
                key={scene.id}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === currentScene
                    ? 'bg-zx-brand scale-125'
                    : i < currentScene
                      ? 'bg-zx-brandSoft'
                      : 'bg-zx-border'
                }`}
              />
            ))}
```

- [ ] **Step 3：进度条确认为品牌渐变（第 56–60 行）**

保持 `from-blue-600 to-indigo-600`（映射后即品牌渐变），无需改动；如需显式品牌色可改为：
```jsx
          className="h-full bg-gradient-to-r from-zx-brand to-zx-brandEnd"
```

- [ ] **Step 4：页脚文字色统一（第 138 行 className）**

```jsx
      <footer className="py-8 text-center text-xs text-zx-muted border-t border-zx-border bg-zx-surface">
```

- [ ] **Step 5：验证**

Run: `npm run build` → 通过。
`npm run dev` 验收：顶栏 logo 为蓝紫；圆点只有「品牌 / 品牌浅 / 灰」三态；进度条蓝紫渐变。

- [ ] **Step 6：提交**

```bash
git add src/App.jsx
git commit -m "feat(ui): 顶栏 logo/圆点/进度条统一为品牌蓝紫，页脚收敛

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Task 4：场景一 · 个人知识图谱（Scene0_Profile.jsx）

**Files:**
- Modify: `src/components/Scene0_Profile.jsx`
- 关联：`src/data/profileData.js`（语义色，放在 Task 10 统一改；此处不动）

**Interfaces — Consumes：** `PageShell` `Card` `PrimaryButton` `Pill` `DemoNote`、icons、品牌令牌。

**改动要点（对应设计稿 §7）：**
1. 外层 `min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-6` + `max-w-5xl` → 改用 `<PageShell>`（统一 1120 宽、去掉每页渐变背景、压缩留白）。
2. 标题区文案改为「知序正在识别小李的知识结构 / 基于答题记录、错题分布和追问过程，生成个人知识画像」，标签「持续追踪 · 每次答题后自动更新」用 `<Pill tone="brand">`。
3. 左卡标题 → `个人知识图谱` + 副说明；进度条高 8px、圆角 999、百分比右对齐；底部加浅灰说明条。
4. 右卡顶部加 **路径规划 Demo 说明**（`<DemoNote>`）；强化「知序推荐（蓝紫高亮）」vs「通用 AI 推荐（灰）」对比；金句用品牌色。
5. CTA 用 `<PrimaryButton variant="gradient">`。

- [ ] **Step 1：替换 import（第 1–3 行）**

```jsx
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { studentProfile, genericPath, personalizedPath, statusConfig } from '../data/profileData'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import Pill from './ui/Pill'
import DemoNote from './ui/DemoNote'
import PrimaryButton from './ui/PrimaryButton'
import { ArrowRightIcon } from './ui/icons'
```

- [ ] **Step 2：升级 `ConfidenceBar`（第 5–36 行）— 8px 进度条、% 右对齐**

```jsx
const ConfidenceBar = ({ confidence, status, label, index }) => {
  const pct = confidence !== null ? Math.round(confidence * 100) : null
  const cfg = statusConfig[status]

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.08 * index, duration: 0.5 }}
      className="flex items-center gap-4 py-2.5"
    >
      <div className="w-28 text-sm font-medium text-zx-primary truncate">{label}</div>
      <div className="flex-1 h-2 bg-zx-surfaceSoft rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: pct !== null ? `${pct}%` : '0%' }}
          transition={{ delay: 0.3 + 0.08 * index, duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ backgroundColor: cfg.color }}
        />
      </div>
      <div className="w-12 text-right text-sm font-bold tabular-nums" style={{ color: cfg.color }}>
        {pct !== null ? `${pct}%` : '—'}
      </div>
      <div className="w-20 text-xs" style={{ color: cfg.color }}>
        {cfg.label}
      </div>
    </motion.div>
  )
}
```

- [ ] **Step 3：升级 `PathStep`（第 38–59 行）— 品牌高亮 vs 灰对比更强**

```jsx
const PathStep = ({ step, isZhixu, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-zx-sm text-sm ${
      isZhixu
        ? 'bg-zx-brandSoft border border-zx-brand/30'
        : 'bg-zx-surfaceSoft border border-zx-border'
    }`}
  >
    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
      isZhixu ? 'bg-zx-brand text-white' : 'bg-zx-muted text-white'
    }`}>
      {step.step}
    </span>
    <span className={isZhixu ? 'text-zx-brandActive font-medium' : 'text-zx-secondary'}>
      {step.label}
    </span>
    {step.reason && (
      <span className={`text-xs ml-auto ${isZhixu ? 'text-zx-brand' : 'text-zx-muted'}`}>
        {step.reason}
      </span>
    )}
  </motion.div>
)
```

- [ ] **Step 4：重写组件返回体（第 71–211 行整体替换为下面内容）**

```jsx
  return (
    <PageShell>
      {/* 标题区 */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <Pill tone="brand" className="mb-4">持续追踪 · 每次答题后自动更新</Pill>
        <h2 className="text-[28px] font-bold text-zx-primary leading-tight">
          知序正在识别<span className="text-zx-brand">{studentProfile.name}</span>的知识结构
        </h2>
        <p className="text-sm text-zx-secondary mt-2">
          基于答题记录、错题分布和追问过程，生成个人知识画像。
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* 左侧：个人知识图谱 */}
        <Card as={motion.div}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-3 p-7"
        >
          <h3 className="zx-card-title">{studentProfile.name}的个人知识图谱</h3>
          <p className="text-xs text-zx-muted mt-1 mb-4">每个知识点的颜色和进度，代表当前掌握置信度。</p>
          <div className="space-y-1">
            {studentProfile.nodes.map((node, i) => (
              <ConfidenceBar key={node.id} confidence={node.confidence} status={node.status} label={node.label} index={i} />
            ))}
          </div>
          <p className="text-[13px] leading-relaxed text-zx-secondary mt-5 rounded-zx-sm bg-zx-surfaceSoft px-4 py-3">
            说明：知序不只看答题对错，而是结合知识点依赖关系、答题稳定性和追问表现，动态更新画像。
          </p>
        </Card>

        {/* 右侧：学习路径对比 */}
        <Card as={motion.div}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="lg:col-span-2 p-7"
        >
          <DemoNote title="路径规划 Demo 说明" className="mb-6">
            真实产品中，路径规划会结合完整知识库、错题记录、笔记内容、学习目标和时间安排，生成更细致的个性化路径。当前页面仅用一个简化案例演示核心逻辑。
          </DemoNote>

          <AnimatePresence>
            {showComparison && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                {/* 通用 AI 推荐 */}
                <div>
                  <div className="text-xs font-semibold text-zx-secondary mb-3">通用 AI 推荐</div>
                  <div className="space-y-2">
                    {genericPath.map((s, i) => (
                      <PathStep key={s.step} step={s} isZhixu={false} delay={0.2 + i * 0.12} />
                    ))}
                  </div>
                  <div className="text-xs text-zx-muted mt-2 ml-9">教材顺序，所有人相同</div>
                </div>

                {/* 分隔 */}
                <div className="relative flex items-center gap-2 py-1">
                  <div className="flex-1 border-t border-dashed border-zx-border" />
                  <span className="text-xs text-zx-muted whitespace-nowrap">同一个学生，两条不同的路</span>
                  <div className="flex-1 border-t border-dashed border-zx-brand/40" />
                </div>

                {/* 知序推荐 */}
                <div>
                  <div className="text-xs font-semibold text-zx-brand mb-3">知序推荐</div>
                  <div className="space-y-2">
                    {personalizedPath.map((s, i) => (
                      <PathStep key={s.step} step={s} isZhixu={true} delay={0.5 + i * 0.12} />
                    ))}
                  </div>
                  <div className="text-xs text-zx-brand/80 mt-2 ml-9">基于小李实际缺口，每人不同</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showInsight && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-6 pt-4 border-t border-zx-border"
              >
                <p className="text-sm text-zx-primary leading-relaxed">
                  不是给所有人同一条路，<br />
                  <span className="font-semibold text-zx-brand">是找到这个人真正缺的那一步。</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>

      {/* 底部操作区 */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="mt-10 text-center"
      >
        <PrimaryButton variant="gradient" onClick={onNext}>
          看看小李用通用 AI 查题时发生了什么 <ArrowRightIcon className="w-4 h-4" />
        </PrimaryButton>
      </motion.div>
    </PageShell>
  )
```

> 注：原第 196 行 CTA 出现延迟 `delay: 3` 偏久，已调到 1.4s，避免页面长时间空着。`showComparison`/`showInsight` 的 `useEffect`（第 65–69 行）保持不变。

- [ ] **Step 5：验证**

Run: `npm run build` → 通过。
`npm run dev` 验收：① 标题黑、副标灰但清晰；② 右卡顶部有「路径规划 Demo 说明」浅蓝紫框；③ 知序推荐明显蓝紫高亮、通用 AI 偏灰；④ 进度条细（8px）、百分比右对齐；⑤ 页面底部留白不空旷；⑥ CTA 为蓝紫渐变。

- [ ] **Step 6：提交**

```bash
git add src/components/Scene0_Profile.jsx
git commit -m "feat(ui): 场景一加入路径规划Demo说明、强化推荐对比、统一容器与品牌色

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Task 5：场景二 · 通用 AI 对比（Scene1_ChatAI.jsx）

**Files:**
- Modify: `src/components/Scene1_ChatAI.jsx`

**Interfaces — Consumes：** `PageShell` `Card` `PrimaryButton`、icons、品牌令牌。

**改动要点（对应设计稿 §8）：**
1. 容器换 `<PageShell>`；宽度从 `max-w-3xl` 放宽到 `max-w-4xl`（聊天+对比卡更饱满，减少左右/下方空旷）。
2. 标题改「通用 AI 能解题，但不一定能建立路径」+ 副标；人物信息卡缩小置于标题下方。
3. 聊天卡产品化：用户气泡品牌**渐变**、AI 气泡浅灰；头部「通用 AI 助手 + 绿色在线点」。
4. 结果区改为正式「当天作业 / 一周后同类题」对比卡（success / danger 浅底），中间加一条结论句。
5. CTA 用 `<PrimaryButton variant="gradient">`。

- [ ] **Step 1：替换 import（第 1–3 行）**

```jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DEMO_CONFIG } from '../config'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import PrimaryButton from './ui/PrimaryButton'
import { CheckIcon, CrossIcon, ArrowRightIcon } from './ui/icons'
```

- [ ] **Step 2：升级结果数据（第 24–27 行）**

```jsx
const examResults = [
  { label: '当天作业',         result: '全对',  desc: '答案被修正，当前题目通过。',   tone: 'success' },
  { label: '一周后同类题',     result: '全错',  desc: '底层概念没有真正补齐。',       tone: 'danger'  },
]
```

- [ ] **Step 3：重写返回体的标题区（替换第 44–65 行）**

```jsx
  return (
    <PageShell>
      <div className="max-w-4xl mx-auto w-full">
        {/* 标题 + 学生信息 */}
        <motion.div
          initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-[28px] font-bold text-zx-primary leading-tight">
            通用 AI 能解题，但不一定能建立<span className="text-zx-brand">路径</span>
          </h2>
          <p className="text-sm text-zx-secondary mt-2">
            它可以给出一次正确答案，却很难判断学生到底卡在哪一层。
          </p>
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 mt-4 bg-zx-surface rounded-full border border-zx-border shadow-zx-card">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-zx-brand to-zx-brandEnd flex items-center justify-center text-white text-xs font-bold">李</div>
            <span className="text-xs font-medium text-zx-primary">小李</span>
            <span className="text-xs text-zx-muted">· 高二 · 湖南某县域高中</span>
          </div>
        </motion.div>
```

- [ ] **Step 4：聊天卡换 `Card` 并调整气泡（替换第 67–128 行）**

```jsx
        {/* 聊天界面 */}
        <Card as={motion.div}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="overflow-hidden"
        >
          {/* 聊天头部 */}
          <div className="px-5 py-3 bg-zx-surfaceSoft border-b border-zx-border flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-zx-success" />
            <span className="text-xs text-zx-secondary font-medium">通用 AI 助手</span>
            <span className="text-xs text-zx-muted ml-auto">模拟对话</span>
          </div>

          {/* 消息列表 */}
          <div className="p-5 space-y-4 min-h-[300px]">
            <AnimatePresence>
              {chatMessages.slice(0, currentMsg + 1).map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[78%] px-4 py-2.5 ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-zx-brand to-zx-brandEnd text-white rounded-2xl rounded-br-md'
                      : 'bg-zx-surfaceSoft text-zx-primary rounded-2xl rounded-bl-md'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <div className={`text-xs mt-1.5 ${msg.role === 'user' ? 'text-white/70' : 'text-zx-muted'}`}>
                      {msg.time}
                      {msg.isCorrect && <span className="ml-2 text-zx-success font-medium">✓ 答案正确</span>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {currentMsg < chatMessages.length - 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center pt-2">
                <button
                  onClick={advanceChat}
                  className="text-sm text-zx-brand hover:text-zx-brandHover font-medium transition-colors"
                >
                  点击继续 →
                </button>
              </motion.div>
            )}
          </div>
        </Card>
```

- [ ] **Step 5：结果对比区 + 中段结论（替换第 130–153 行的结果块）**

```jsx
        {/* 结果对比 */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-6 grid grid-cols-2 gap-4"
            >
              {examResults.map((item, i) => {
                const isOk = item.tone === 'success'
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.2 }}
                    className={`rounded-zx p-5 border ${
                      isOk ? 'bg-zx-successSoft border-zx-success/20' : 'bg-zx-dangerSoft border-zx-danger/20'
                    }`}
                  >
                    <div className="text-xs text-zx-muted mb-1">{item.label}</div>
                    <div className={`flex items-center gap-2 text-xl font-bold ${isOk ? 'text-zx-success' : 'text-zx-danger'}`}>
                      {isOk ? <CheckIcon className="w-5 h-5" /> : <CrossIcon className="w-5 h-5" />}
                      {item.result}
                    </div>
                    <div className="text-xs text-zx-secondary mt-2 leading-relaxed">{item.desc}</div>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
```

- [ ] **Step 6：洞察文案区改产品化结论 + 渐变 CTA（替换第 155–185 行）**

```jsx
        {/* 结论 + CTA */}
        <AnimatePresence>
          {showInsight && (
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-center"
            >
              <p className="text-base text-zx-primary font-medium leading-relaxed">
                问题不在于 AI 会不会解题，<br />
                <span className="text-zx-danger font-semibold">而在于它有没有持续理解这个学生。</span>
              </p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-6">
                <PrimaryButton variant="gradient" onClick={onNext}>
                  看看知序怎么处理 <ArrowRightIcon className="w-4 h-4" />
                </PrimaryButton>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageShell>
  )
```

> 注：原文件结尾 `</div></div>` 结构改为 `</div></PageShell>`，注意闭合标签数量（外层多包了一个 `max-w-4xl` div）。

- [ ] **Step 7：验证**

Run: `npm run build` → 通过。
`npm run dev` 验收：① 新标题到位；② 用户气泡蓝紫渐变、AI 气泡浅灰；③ 结果区为两张正式对比卡（绿 / 红浅底，带说明文字）；④ 中段有「问题不在于…」结论；⑤ 页面不空旷；⑥ CTA 渐变。

- [ ] **Step 8：提交**

```bash
git add src/components/Scene1_ChatAI.jsx
git commit -m "feat(ui): 场景二改新标题/渐变气泡/正式对比卡，补中段结论

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Task 6：场景三 · LEKT 先修缺口检测（Scene2_KnowledgeMap.jsx）

**Files:**
- Modify: `src/components/Scene2_KnowledgeMap.jsx`

**改动要点（令牌自动迁移为主，少量结构）：**
1. 容器换 `<PageShell>`（去掉 `min-h-screen ... gradient ... py-12`），减少留白。
2. 顶部加页面标题/副标，使其不再「只有一个步骤指示器」显得空。
3. 左右卡片换 `Card`（圆角 18 / 轻阴影统一）；图例、分析面板配色经令牌自动转品牌；分析按钮用品牌 solid。
4. SVG 节点保持逻辑不变（红/橙/绿为语义色，符合规范），无需改色。

- [ ] **Step 1：替换 import（第 1–4 行追加）**

```jsx
import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { backtrackSequence, backtrackMessages } from '../data/backtrackSequence'
import { statusColor } from '../data/graphData'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
```

- [ ] **Step 2：外层容器与标题（替换第 194–198 行）**

把：
```jsx
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <StepIndicator step={1} total={3} label="LEKT 先修缺口检测" />
```
改为：
```jsx
  return (
    <PageShell>
      <div className="mb-6">
        <StepIndicator step={1} total={3} label="LEKT 先修缺口检测" />
        <h2 className="text-[28px] font-bold text-zx-primary leading-tight mt-4">
          知序沿先修链路，<span className="text-zx-brand">追溯真正的缺口</span>
        </h2>
        <p className="text-sm text-zx-secondary mt-2">
          表面卡在电磁感应，知序会一路向下追，直到找到那个最早断掉的基础环节。
        </p>
      </div>
```

- [ ] **Step 3：左右两张卡片换 Card**

- 左卡（第 201–204 行）`<motion.div ... className="lg:col-span-7 bg-white rounded-2xl border border-zx-border p-6 shadow-sm">` → 
```jsx
          <Card as={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-7 p-7">
```
对应结尾 `</motion.div>`（第 273 行）→ `</Card>`。
- 右卡内层状态面板（第 283 行）`<div className="bg-white rounded-2xl border border-zx-border p-6 shadow-sm flex-1">` → 
```jsx
            <Card className="p-7 flex-1">
```
对应结尾 `</div>`（第 380 行）→ `</Card>`。
- 左卡标题（第 206–208 行）改为 `<h3 className="zx-card-title mb-2">知识图谱 · 先修链路</h3>`。

- [ ] **Step 4：分析/完成按钮统一（第 295–302 行、第 370–377 行）**

两处 `bg-blue-600 ... hover:bg-blue-700` 经令牌已是品牌色，无需改；如需统一交互可保留。结尾外层 `</div></div>` → `</PageShell>`（注意：移除了一层 `max-w-6xl` 包裹 div，最外层闭合改为 `</PageShell>`）。

- [ ] **Step 5：验证**

Run: `npm run build` → 通过。
`npm run dev` 验收：① 顶部有标题/副标不再空旷；② 卡片圆角 18、轻阴影统一；③ 图谱红/橙/绿语义色正常；④ 留白收敛。

- [ ] **Step 6：提交**

```bash
git add src/components/Scene2_KnowledgeMap.jsx
git commit -m "feat(ui): 场景三补页面标题、统一卡片容器与品牌色，收敛留白

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Task 7：场景四 · 苏格拉底追问（Scene2_Socratic.jsx）

**Files:**
- Modify: `src/components/Scene2_Socratic.jsx`

**Interfaces — Consumes：** `PageShell` `Card`、icons、品牌令牌。

**改动要点（对应设计稿 §9）：**
1. 容器换 `<PageShell>`；顶部加明确标题/副标 + 步骤胶囊。
2. 左卡「当前诊断焦点」：先修链路改为**垂直诊断时间线**，状态标签按规范配色（当前红 / 已掌握绿 / 不稳橙 / 未解锁灰）。
3. 右卡产品化：头部仅头部用蓝紫渐变；输入框品牌聚焦；提交按钮品牌；「跳过演示」放右下角浅灰；提示保留。

- [ ] **Step 1：替换 import（第 1–3 行）**

```jsx
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { socraticQuestion, matchAnswer } from '../data/socratesRules'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import { CheckIcon, CrossIcon, AlertIcon, LockIcon } from './ui/icons'
```

- [ ] **Step 2：新增垂直诊断链路数据 + 组件（在 `export default` 前插入）**

```jsx
// 先修链路（自顶向下：目标 → ... → 当前缺口 → 已掌握地基）
const prereqChain = [
  { label: '电磁感应',      tone: 'locked',  note: '未解锁' },
  { label: '楞次定律',      tone: 'warning', note: '依赖未通，掌握不稳' },
  { label: '安培力方向判断', tone: 'danger',  note: '当前缺口', current: true },
  { label: '受力分析',      tone: 'success', note: '已掌握' },
]

const toneStyle = {
  success: { box: 'bg-zx-successSoft border-zx-success/30 text-zx-success', Icon: CheckIcon },
  warning: { box: 'bg-zx-warningSoft border-zx-warning/30 text-zx-warning', Icon: AlertIcon },
  danger:  { box: 'bg-zx-dangerSoft border-zx-danger/40 text-zx-danger',    Icon: CrossIcon },
  locked:  { box: 'bg-zx-surfaceSoft border-zx-border text-zx-muted',       Icon: LockIcon  },
}

const PrereqTimeline = () => (
  <div className="relative pl-4">
    <div className="absolute left-[7px] top-2 bottom-2 w-px bg-zx-border" />
    <div className="space-y-2.5">
      {prereqChain.map((n) => {
        const s = toneStyle[n.tone]
        return (
          <div key={n.label} className="relative flex items-center gap-3">
            <span className={`absolute -left-4 w-3.5 h-3.5 rounded-full border-2 bg-zx-surface ${
              n.current ? 'border-zx-danger' : 'border-zx-border'
            }`} />
            <div className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-zx-sm border text-sm ${s.box} ${
              n.current ? 'ring-2 ring-zx-danger/20' : ''
            }`}>
              <s.Icon className="w-4 h-4 shrink-0" />
              <span className="font-medium">{n.label}</span>
              <span className="text-xs opacity-80 ml-auto">{n.note}</span>
            </div>
          </div>
        )
      })}
    </div>
  </div>
)
```

- [ ] **Step 3：外层容器 + 标题 + 步骤胶囊（替换第 70–79 行）**

```jsx
  return (
    <PageShell>
      <div className="mb-6">
        <span className="inline-flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-zx-brand text-white text-xs font-bold flex items-center justify-center">2/3</span>
          <span className="text-sm text-zx-secondary">苏格拉底追问</span>
        </span>
        <h2 className="text-[28px] font-bold text-zx-primary leading-tight mt-4">
          知序不直接给答案，而是<span className="text-zx-brand">先定位缺口</span>
        </h2>
        <p className="text-sm text-zx-secondary mt-2">
          通过苏格拉底式追问，判断学生到底是不懂题目，还是前置知识没有打通。
        </p>
      </div>
```

- [ ] **Step 4：左卡换 Card + 垂直链路（替换第 82–122 行的左卡 motion.div）**

```jsx
          {/* 左侧：当前诊断焦点 */}
          <Card as={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-4 p-6">
            <h3 className="zx-card-title mb-1">当前诊断焦点</h3>
            <p className="text-xs text-zx-muted mb-4">沿先修链路定位最早断掉的环节。</p>
            <motion.div
              animate={{ boxShadow: ['0 0 0 rgba(239,68,68,0)', '0 0 18px rgba(239,68,68,0.35)', '0 0 0 rgba(239,68,68,0)'] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-full px-4 py-3 bg-zx-danger text-white rounded-zx-sm text-center font-semibold text-sm mb-5"
            >
              安培力方向判断
            </motion.div>
            <div className="text-xs font-semibold text-zx-secondary mb-3">先修链路</div>
            <PrereqTimeline />
          </Card>
```

- [ ] **Step 5：右卡换 Card（第 125–131 行）**

```jsx
          {/* 右侧：对话区 */}
          <Card as={motion.div}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-8 overflow-hidden flex flex-col"
            style={{ minHeight: '480px' }}
          >
```
对应该 motion.div 的结尾 `</motion.div>`（第 271 行）→ `</Card>`。头部渐变（第 133 行）保持 `from-blue-600 to-indigo-600`（映射后即品牌渐变）或显式改 `from-zx-brand to-zx-brandEnd`。

- [ ] **Step 6：输入区 / 提交按钮 / 跳过（第 200–245 行）**

- 输入框聚焦色（第 217–219 行）`focus:border-blue-400 focus:ring-blue-100` 已映射品牌；可显式改 `focus:border-zx-brand focus:ring-zx-brandSoft`。
- 提交按钮（第 224 行）`bg-zx-primary` → `bg-zx-brand hover:bg-zx-brandHover`（6 处 CTA 之一）：
```jsx
                      className="px-5 py-2.5 bg-zx-brand text-white rounded-zx-sm text-sm font-medium
                                 hover:bg-zx-brandHover transition-all duration-200
                                 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
```
- 「跳过演示」（第 236–241 行）已在右下、浅灰，保持；提示 `text-zx-muted`。
- 「答对后操作」按钮（第 260–267 行）`bg-blue-600` 已映射品牌，保持。
- 外层结尾 `</div></div>`（第 272–273 行对应 grid 容器和 max-w 容器）→ 改为 `</div></PageShell>`（grid 容器 `</div>` 保留，最外 max-w div 由 PageShell 取代）。

- [ ] **Step 7：验证**

Run: `npm run build` → 通过。
`npm run dev` 验收：① 顶部有标题/副标 + 2/3 胶囊；② 左卡先修链路为竖直时间线，节点带圆点连线 + 状态色 + 线性图标，「安培力方向判断」标红为当前；③ 右卡头部蓝紫渐变、其余白底；④ 提交按钮品牌色、跳过演示在右下浅灰；⑤ 输入聚焦为品牌色。

- [ ] **Step 8：提交**

```bash
git add src/components/Scene2_Socratic.jsx
git commit -m "feat(ui): 场景四加标题、先修链路改垂直诊断时间线、对话框产品化

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Task 8：场景五 · 画像更新 + 路径重规划（Scene2_ProfileUpdate.jsx）

**Files:**
- Modify: `src/components/Scene2_ProfileUpdate.jsx`

**改动要点（令牌自动迁移为主）：**
1. 容器换 `<PageShell>`，去 `min-h-screen ... gradient ... py-12`。
2. 三列卡片换 `Card`；标题用 `zx-card-title`（不再小号灰 uppercase）。
3. 节点色值在数据里（`#22C55E/#EF4444/#F59E0B`）已符合语义规范，保留。
4. 底部 CTA `bg-zx-primary` → 品牌渐变；补一句结论已有，微调。

- [ ] **Step 1：import 追加（第 1–2 行后）**

```jsx
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import PrimaryButton from './ui/PrimaryButton'
import { ArrowRightIcon } from './ui/icons'
```

- [ ] **Step 2：外层容器（替换第 125–127 行）**

```jsx
  return (
    <PageShell>
      <div className="mb-6">
```
（保留原步骤指示器块；最外层结尾 `</div></div>` 第 329–330 行 → `</PageShell>`，移除多余 max-w 包裹。）

- [ ] **Step 3：三列卡片换 Card（第 139、189、252 行的 motion.div）**

把三处 `className="bg-white rounded-2xl border border-zx-border p-6 shadow-sm"` 的 `<motion.div ...>` 改为 `<Card as={motion.div} ...>`，对应三处结尾 `</motion.div>` 改为 `</Card>`。三处 `<h3 className="text-sm font-semibold text-zx-muted uppercase tracking-wide mb-5">` 改为 `<h3 className="zx-card-title mb-5">`。

- [ ] **Step 4：底部状态栏卡片 + CTA（第 297 行 & 第 316–324 行）**

- 第 297 行底部状态卡 `className="bg-white rounded-2xl border border-zx-border p-5 shadow-sm"` → `className="zx-card p-5"`。
- CTA（第 316–324 行）替换：
```jsx
                <PrimaryButton variant="gradient" onClick={onNext}>
                  查看最终对比 <ArrowRightIcon className="w-4 h-4" />
                </PrimaryButton>
```

- [ ] **Step 5：验证**

Run: `npm run build` → 通过。
`npm run dev` 验收：① 三列卡圆角/阴影统一、标题为 16/600 深色；② 数字滚动、置信度跳变正常；③ 底部状态栏 + 渐变 CTA；④ 留白收敛。

- [ ] **Step 6：提交**

```bash
git add src/components/Scene2_ProfileUpdate.jsx
git commit -m "feat(ui): 场景五统一卡片容器/标题层级/品牌CTA

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Task 9：场景六 · 效果对比（Scene3_Compare.jsx）

**Files:**
- Modify: `src/components/Scene3_Compare.jsx`

**Interfaces — Consumes：** `PageShell` `Card` `PrimaryButton` `DemoNote`、icons、品牌令牌。

**改动要点（对应设计稿 §10、§13.14）：**
1. 容器换 `<PageShell>`。
2. `CompareCard` / `PillarCard` 圆角统一 18、品牌高亮卡用 `zx-brand` 系；图标 ✓/✗ 换线性图标。
3. **在收尾处加 `<DemoNote>`**（设计稿要求的固定 Demo 说明组件），位于双支柱之后、CTA 之前。
4. 末尾保留金句结论 + 「了解知序」CTA（改品牌渐变）。

- [ ] **Step 1：import 追加（第 1–2 行后）**

```jsx
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import PrimaryButton from './ui/PrimaryButton'
import DemoNote from './ui/DemoNote'
import { CheckIcon, CrossIcon } from './ui/icons'
```

- [ ] **Step 2：`CompareCard` 图标与高亮（替换第 34–68 行）**

```jsx
const CompareCard = ({ title, items, isZhixu, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className={`rounded-zx border p-6 ${
      isZhixu
        ? 'border-zx-brand/40 bg-zx-brandSubtle shadow-zx-brand'
        : 'border-zx-border bg-zx-surface shadow-zx-card'
    }`}
  >
    <h3 className={`text-lg font-bold mb-5 ${isZhixu ? 'text-zx-brand' : 'text-zx-secondary'}`}>{title}</h3>
    <div className="space-y-4">
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: isZhixu ? 10 : -10 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: delay + 0.3 + i * 0.2 }}
          className="flex items-start gap-3"
        >
          <span className={`mt-0.5 shrink-0 ${item.pass ? 'text-zx-success' : 'text-zx-danger'}`}>
            {item.pass ? <CheckIcon className="w-4 h-4" /> : <CrossIcon className="w-4 h-4" />}
          </span>
          <div>
            <div className="text-sm font-medium text-zx-primary">{item.label}</div>
            <div className="text-xs text-zx-secondary">{item.desc}</div>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
)
```

- [ ] **Step 3：`PillarCard` 容器统一（第 70–83 行）**

把 `className="bg-white rounded-2xl border border-zx-border p-6 shadow-sm"` 改为 `className="zx-card p-6"`；数字方块 `bg-blue-600` 已映射品牌，保留。

- [ ] **Step 4：外层换 PageShell（替换第 95–97 行 与 末尾闭合）**

```jsx
  return (
    <PageShell>
      <div className="w-full">
```
末尾原 `</div></div>`（第 233–234 行）→ `</div></PageShell>`。

- [ ] **Step 5：双支柱后插入 Demo 说明组件（在第 206 行 `</div>` 之后、底部 CTA `motion.div` 之前插入）**

```jsx
              <DemoNote className="mt-8 max-w-3xl mx-auto">
                当前演示只展示一个高度简化的学习路径案例。真实产品中，知序会结合笔记、错题、上传资料、知识图谱、学习分析、智能提醒和长期追踪，形成更完整的个人知识系统。
              </DemoNote>
```

- [ ] **Step 6：底部 CTA 改品牌渐变（替换第 218–228 行）**

```jsx
                <div>
                  <PrimaryButton
                    variant="gradient"
                    className="px-10 h-12 text-base font-semibold"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    了解知序
                  </PrimaryButton>
                </div>
```

- [ ] **Step 7：验证**

Run: `npm run build` → 通过。
`npm run dev` 验收：① 对比卡圆角 18、知序卡蓝紫高亮 + 品牌阴影；② ✓/✗ 为线性图标；③ 双支柱后出现「Demo 说明」浅蓝紫框；④ LVR 数字对比正常；⑤ 「了解知序」渐变按钮。

- [ ] **Step 8：提交**

```bash
git add src/components/Scene3_Compare.jsx
git commit -m "feat(ui): 场景六统一对比卡/支柱卡、线性图标、加入Demo说明组件

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Task 10：全局收尾与整体验收

**Files:**
- Modify: `src/data/profileData.js:34-39`（语义色对齐产品）
- Create: `src/styles/tokens.md`（令牌速查，纯文档）
- 全场景目检

- [ ] **Step 1：`profileData.js` 语义色对齐产品（替换第 34–39 行 statusConfig）**

```js
export const statusConfig = {
  ok:     { color: '#22C55E', bg: '#ECFDF3', label: '稳固掌握', icon: '✓' },
  weak:   { color: '#F59E0B', bg: '#FFFBEB', label: '掌握不稳', icon: '!' },
  failed: { color: '#EF4444', bg: '#FEF2F2', label: '明显缺口', icon: '✗' },
  locked: { color: '#9CA3AF', bg: '#F3F4F6', label: '未解锁',   icon: '—' },
}
```

- [ ] **Step 2：创建 `src/styles/tokens.md`（令牌速查表）**

写入 Global Constraints 中的色值/圆角/阴影/字号表，作为后续维护与前端 Agent 的单一参考来源（内容同本计划「Global Constraints」节）。

- [ ] **Step 3：全局检索残留旧风格**

Run: `grep -rn "from-slate-50\|min-h-screen\|rounded-2xl\|shadow-sm\|text-blue-\|bg-blue-" src/components`
逐条确认：① 不再有 `min-h-screen` + `from-slate-50` 的每页大渐变背景（应已全部由 PageShell 取代）；② 残留 `rounded-2xl`（=16px）若属主卡片，统一改 `rounded-zx`（18）；③ `blue-*` 残留均为品牌语义（经令牌映射 OK），无误用为「info 蓝」的情况。

- [ ] **Step 4：整页点击走查（验收清单）**

`npm run build` 通过后 `npm run dev`，从场景一点到场景六，逐项核对：
- [ ] 全程背景为 `#F7F7FA` 浅灰，卡片纯白，**无纯白铺满**。
- [ ] 主色统一蓝紫（`#6366F1`），渐变仅出现在 CTA / 对话头部 / 重点卡片。
- [ ] 圆角：大卡 18 / 按钮 14 / 胶囊 999 一致。
- [ ] 文字：标题深黑、说明灰但不灰蒙蒙。
- [ ] 语义色（红/橙/绿）只出现在状态提示，未当装饰。
- [ ] 每页主内容高度 ≥ 视口 65%，底部留白 ≤ 72px，无 PPT 空页感。
- [ ] 无 Emoji 图标（favicon 已换、✓/✗ 已换线性图标）；CTA 箭头 `→` 保留可接受。
- [ ] 场景一有「路径规划 Demo 说明」；场景六有「Demo 说明」组件。
- [ ] 6 个 CTA + logo 均为品牌色/渐变，无遗留深蓝 `#1a2744`。

- [ ] **Step 5：提交**

```bash
git add src/data/profileData.js src/styles/tokens.md
git commit -m "chore(ui): 对齐语义色、补令牌速查文档，全局收尾

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

- [ ] **Step 6：（可选）合并**

```bash
git checkout main && git merge --no-ff feat/ui-optimization
```

---

## Self-Review（计划自检）

**1. 设计稿覆盖核对：**
- §2–3 品牌/主题色 → Task 1 ✅
- §4 全局布局/容器/顶栏 → Task 1（容器令牌）+ Task 2（PageShell）+ Task 3（顶栏）✅
- §5 卡片规范 → Task 2（Card）✅
- §6 字体层级 → Task 1（fontFamily）+ 各场景标题用 `text-[28px]`/`zx-card-title` ✅
- §7 场景一 → Task 4 ✅（含路径规划 Demo 说明、推荐强对比、进度条/百分比、说明条）
- §8 场景二 → Task 5 ✅（新标题、渐变气泡、当天/一周后对比卡、中段结论、CTA）
- §9 场景四 → Task 7 ✅（标题副标、垂直诊断链路、产品化对话框、品牌输入/按钮、跳过右下）
- §10 Demo 说明组件 → Task 2（组件）+ Task 4 & Task 9（落位）✅
- §11 留白原则 → Task 2（PageShell：65% 高、底 72px）+ 各场景 ✅
- §12 与 Web 主界面统一 → 全程对齐 `web_colors/web_theme/web_shadows` ✅
- §13 改动清单 1–18 → 分散落在 Task 1–10，逐条可追 ✅
- 未单列的场景三/五（设计稿未细化）→ Task 6 / Task 8 做最小统一 ✅

**2. 占位符扫描：** 无 TODO/TBD；每个代码步骤均给出完整可用代码。✅

**3. 类型/命名一致性：** 组件名、props（`variant`/`tone`/`as`）、令牌类名（`zx-brand*`、`rounded-zx`、`shadow-zx-card`）在 Task 1–2 定义，Task 3–10 引用一致；图标名统一 `*Icon`。✅

**已知取舍（执行时按此处理）：** 设计稿建议卡片圆角 20px、容器 1120px、success `#16A34A`；本计划改用真实产品值（卡片 **18px**、success `#22C55E`），因为「与 Web 主产品统一」是设计稿第 12/14 节的总纲，差异 ≤2px / 肉眼难辨，以产品令牌为准。容器宽度取设计稿的 **1120px**（产品 1180，演示居中取较窄更聚焦）。

---

## 执行方式

计划已就绪。两种执行方式：

1. **逐场景子代理（推荐）** — Task 1→10 每个派一个全新子代理实现，任务间评审，迭代快。
2. **本会话内联执行** — 按 `superpowers:executing-plans` 在当前会话分批执行 + 检查点。

请选择执行方式。
