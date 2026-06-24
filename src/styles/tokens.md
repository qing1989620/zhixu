# 知序 Design Token 速查表

> 单一参考来源：所有色值、尺寸、阴影均直接对齐知拾 Web 主产品
> (`web_colors.dart` / `web_theme.dart` / `web_shadows.dart` / `web_dimensions.dart`)

---

## 品牌色（蓝紫系）

| Token              | Tailwind 类          | 色值        | 用途               |
|--------------------|----------------------|-------------|--------------------|
| `zx-brand`         | `bg/text-zx-brand`   | `#6366F1`   | 品牌主色、CTA 底色 |
| `zx-brandHover`    | `bg-zx-brandHover`   | `#5558E8`   | hover 态           |
| `zx-brandActive`   | `bg-zx-brandActive`  | `#4F46E5`   | active/pressed 态  |
| `zx-brandSoft`     | `bg-zx-brandSoft`    | `#EEF2FF`   | 浅品牌底（标签、卡片浅底） |
| `zx-brandSubtle`   | `bg-zx-brandSubtle`  | `#F4F5FF`   | 极浅品牌底         |
| `zx-brandEnd`      | `to-zx-brandEnd`     | `#7C3AED`   | 品牌渐变终点       |

**品牌渐变：** `linear-gradient(135deg, #6366F1 0%, #7C3AED 100%)`
Tailwind: `bg-gradient-to-br from-zx-brand to-zx-brandEnd`

---

## 背景 / 卡片色

| Token              | Tailwind 类           | 色值        | 用途               |
|--------------------|-----------------------|-------------|--------------------|
| `zx-bg`            | `bg-zx-bg`            | `#F7F7FA`   | 页面背景（禁止纯白铺满） |
| `zx-bgSubtle`      | `bg-zx-bgSubtle`      | `#FAFAFC`   | 输入框底色         |
| `zx-surface`       | `bg-zx-surface`       | `#FFFFFF`   | 卡片、浮层白底     |
| `zx-surfaceSoft`   | `bg-zx-surfaceSoft`   | `#F9FAFB`   | 浅卡片、次级面板   |
| `zx-border`        | `border-zx-border`    | `#E5E7EB`   | 默认边框           |
| `zx-borderSoft`    | `border-zx-borderSoft`| `#EEF0F4`   | 更浅边框           |

---

## 文字色

| Token          | Tailwind 类         | 色值        | 用途                     |
|----------------|---------------------|-------------|--------------------------|
| `zx-primary`   | `text-zx-primary`   | `#111827`   | 主文字（标题/正文深黑）  |
| `zx-secondary` | `text-zx-secondary` | `#6B7280`   | 次要文字（说明文字）     |
| `zx-muted`     | `text-zx-muted`     | `#9CA3AF`   | 辅助文字（时间/单位等）  |

---

## 语义色（仅用于状态提示，禁止当装饰）

| 状态    | Token           | 主色        | 浅底 Token        | 浅底色      |
|---------|-----------------|-------------|-------------------|-------------|
| success | `zx-success`    | `#22C55E`   | `zx-successSoft`  | `#ECFDF3`   |
| warning | `zx-warning`    | `#F59E0B`   | `zx-warningSoft`  | `#FFFBEB`   |
| danger  | `zx-danger`     | `#EF4444`   | `zx-dangerSoft`   | `#FEF2F2`   |
| info    | `zx-info`       | `#3B82F6`   | `zx-infoSoft`     | `#EFF6FF`   |

---

## 圆角

| Token        | Tailwind 类      | 值      | 用途              |
|--------------|------------------|---------|-------------------|
| `rounded-zx` | `rounded-zx`     | `18px`  | 大卡片            |
| `rounded-zx-sm` | `rounded-zx-sm` | `14px` | 按钮、输入框      |
| —            | `rounded-full`   | `999px` | 胶囊标签（Pill）  |
| —            | `rounded-[10px]` | `10px`  | 小 chip           |

---

## 阴影

| Token              | Tailwind 类           | 值                                        |
|--------------------|-----------------------|-------------------------------------------|
| `shadow-zx-card`   | `shadow-zx-card`      | `0 8px 24px rgba(15,23,42,0.05)`          |
| `shadow-zx-card-hover` | `shadow-zx-card-hover` | `0 12px 32px rgba(15,23,42,0.08)`   |
| `shadow-zx-brand`  | `shadow-zx-brand`     | `0 12px 28px rgba(99,102,241,0.18)`       |

---

## 字体

**字体栈：** `Inter, "SF Pro Display", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", -apple-system, sans-serif`

| 用途           | 字号  | 字重 | Tailwind               |
|----------------|-------|------|------------------------|
| 页面大标题     | 28px  | 700  | `text-[28px] font-bold` |
| 模块标题       | 20px  | 600  | `text-xl font-semibold` |
| 卡片标题       | 16px  | 600  | `zx-card-title`（`.text-base.font-semibold.text-zx-primary`） |
| 正文           | 14px  | 400/500 | `text-sm`           |
| 辅助说明       | 13px  | 400  | `text-[13px]`          |
| 最小/标签      | 12px  | 400  | `text-xs`              |
| 强调数字       | 24–32px | 700 | `text-2xl–text-3xl font-bold` |

---

## 内容容器

```
max-width: 1120px
margin: 0 auto
padding: 64px 32px 72px   (顶 64 / 左右 32 / 底 72)
```

Tailwind (via PageShell): `max-w-[1120px] px-8 pt-16 pb-[72px]`

---

## 留白规则

- 主内容高度 ≥ 视口 65%
- 底部留白 ≤ 72px
- 内容少时用说明/对比/结论填充，**不留空**
- 渐变仅用于主按钮、卡片头部小区域、重点卡片，**禁止整页大面积渐变**

---

## blue / indigo 映射说明

`tailwind.config.js` 中已将 `blue-*` / `indigo-*` 整体重映射到品牌蓝紫家族，
因此现有场景文件中残留的 `blue-600`、`indigo-500` 等工具类自动输出品牌色，无需手改。
