# Pixel Pet Studio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在当前项目中落地一个中文的 `pixel-pet-studio` 本地技能，让 Codex 能围绕本地像素宠物角色档案生成单人场景、双角色互动和回忆沉淀。

**Architecture:** 采用“技能定义 + 参考文档 + 工作区数据结构 + 示例内容”的轻量架构。技能本体负责判断请求类型和输出要求，参考文档负责补充目录约定与提示词模式，项目工作区负责保存角色、互动和回忆，示例数据用于验证技能是否能稳定读写本地世界状态。

**Tech Stack:** Markdown skill files, YAML metadata, JSON workspace records, HTML/CSS/JavaScript scene directories, Git

---

## 文件结构

本次实现需要创建或修改的文件如下。

### 技能目录

- Create: `skills/pixel-pet-studio/SKILL.md`
- Create: `skills/pixel-pet-studio/agents/openai.yaml`
- Create: `skills/pixel-pet-studio/references/workspace-schema.md`
- Create: `skills/pixel-pet-studio/references/prompt-patterns.md`

### 工作区骨架

- Create: `pets/registry.json`
- Create: `pets/crab-mascot/profile.json`
- Create: `pets/crab-mascot/assets/palette.json`
- Create: `pets/crab-mascot/assets/sprite-spec.json`
- Create: `pets/crab-mascot/memory/2026-04-02-drifting-on-lotus.md`
- Create: `pets/crab-mascot/scenes/2026-04-02-drifting-on-lotus/index.html`
- Create: `pets/crab-mascot/scenes/2026-04-02-drifting-on-lotus/styles.css`
- Create: `pets/crab-mascot/scenes/2026-04-02-drifting-on-lotus/script.js`
- Create: `pets/crab-mascot/scenes/2026-04-02-drifting-on-lotus/scene.json`
- Create: `interactions/crab-mascot__mochi-cat/2026-04-03-ice-cream-share/index.html`
- Create: `interactions/crab-mascot__mochi-cat/2026-04-03-ice-cream-share/styles.css`
- Create: `interactions/crab-mascot__mochi-cat/2026-04-03-ice-cream-share/script.js`
- Create: `interactions/crab-mascot__mochi-cat/2026-04-03-ice-cream-share/scene.json`
- Create: `interactions/crab-mascot__mochi-cat/2026-04-03-ice-cream-share/memory.md`
- Create: `pets/mochi-cat/profile.json`

### 文档

- Modify: `docs/superpowers/specs/2026-04-02-pixel-pet-studio-design.md`
- Create: `docs/superpowers/plans/2026-04-02-pixel-pet-studio.md`

## Task 1: 初始化技能目录与元数据

**Files:**
- Create: `skills/pixel-pet-studio/SKILL.md`
- Create: `skills/pixel-pet-studio/agents/openai.yaml`

- [ ] **Step 1: 创建技能目录骨架**

Run:

```powershell
New-Item -ItemType Directory -Force 'D:\codex_workspace\mypet\skills\pixel-pet-studio\agents'
New-Item -ItemType Directory -Force 'D:\codex_workspace\mypet\skills\pixel-pet-studio\references'
```

Expected:

- 两个目录成功创建，无报错。

- [ ] **Step 2: 编写 `SKILL.md` 的 YAML 头部和核心概述**

Write:

```markdown
---
name: pixel-pet-studio
description: Use when Codex needs to create or continue a local pixel-pet character workspace, generate HTML/CSS/JS pixel animation scenes, preserve character continuity, write interaction memories, or build companion-style scenes around one or more recurring pet characters
---

# Pixel Pet Studio

## 概述

使用这个技能来维护本地像素宠物角色宇宙。优先读取已有角色档案和回忆，再生成新的场景目录、互动页面与回忆记录。
```

Expected:

- `SKILL.md` 使用合法 frontmatter。
- 描述字段同时覆盖“新建角色”“续写角色”“互动”“回忆”触发条件。

- [ ] **Step 3: 在 `SKILL.md` 中写入执行规则**

Append:

```markdown
## 执行规则

1. 先识别请求类型：新角色、单角色场景、双角色互动、基于回忆续写。
2. 优先读取 `pets/registry.json`、相关 `profile.json`、最近的 `memory` 与必要的 `scene.json`。
3. 默认输出可本地直接打开的 `HTML + CSS + JS` 场景目录，而不是视频。
4. 默认提供轻交互，不生成纯静态展示页。
5. 每次场景生成后必须同步写入 `scene.json` 与回忆文件。
6. 如果用户未明确指定角色，但语义明显在延续旧角色，先扫描本地档案与最近回忆再决定是否创建新角色。
7. 如果上下文不足以稳定续写，明确说明假设，禁止悄悄改变既有角色设定。
```

Expected:

- 规则与设计文档一致。
- 没有出现英语占位语、TODO 或“以后补充”字样。

- [ ] **Step 4: 生成 `openai.yaml`**

Write:

```yaml
display_name: Pixel Pet Studio
short_description: 生成和延续本地像素宠物角色、互动场景与回忆
default_prompt: 为当前项目中的像素宠物角色生成或延续一个可直接运行的 HTML/CSS/JS 场景，并同步维护角色档案与回忆
```

Expected:

- `openai.yaml` 为有效 YAML。
- 展示名称和说明与技能用途一致。

- [ ] **Step 5: 运行一次基础验证**

Run:

```powershell
$skillPath = 'D:\codex_workspace\mypet\skills\pixel-pet-studio'
Get-Content -Raw "$skillPath\SKILL.md" | Out-Null
Get-Content -Raw "$skillPath\agents\openai.yaml" | Out-Null
```

Expected:

- 两个文件都能正常读取。
- 没有路径错误和语法截断。

- [ ] **Step 6: 提交这一块**

Run:

```powershell
git add skills/pixel-pet-studio
git commit -m "feat: initialize pixel pet studio skill"
```

Expected:

- Git 提交成功。

## Task 2: 编写技能参考文档

**Files:**
- Create: `skills/pixel-pet-studio/references/workspace-schema.md`
- Create: `skills/pixel-pet-studio/references/prompt-patterns.md`

- [ ] **Step 1: 编写工作区结构参考**

Write:

```markdown
# 工作区结构

## 根目录

- `pets/`：角色档案与单角色场景
- `interactions/`：多角色互动场景

## 角色目录

每个角色目录至少包含：

- `profile.json`
- `assets/`
- `scenes/`
- `memory/`

## 命名规则

- 角色目录使用 kebab-case，例如 `crab-mascot`
- 场景目录使用 `YYYY-MM-DD-scene-slug`
- 双角色互动目录使用 `pet-a__pet-b`
```

Expected:

- 目录职责与命名规则清晰。

- [ ] **Step 2: 编写数据文件约定**

Append:

```markdown
## 数据文件

### `pets/registry.json`

记录所有角色 id、显示名、创建时间、最近互动时间和档案路径。

### `profile.json`

至少包含：

- `id`
- `name`
- `species`
- `persona_summary`
- `personality`
- `speech_style`
- `visual_traits`
- `default_palette`
- `animation_style`
- `relationship_notes`

### `scene.json`

至少包含：

- `title`
- `slug`
- `participants`
- `premise`
- `mood`
- `props`
- `animation_beats`
- `interaction_hooks`
- `memory_summary`
```

Expected:

- 字段名与设计文档一致。

- [ ] **Step 3: 编写提示词模式参考**

Write:

```markdown
# 提示词模式

## 新角色创建

输入特征：

- 用户描述新的宠物主角
- 用户强调性格、外观、喜好

处理方式：

1. 提炼角色身份与个性摘要。
2. 生成稳定的角色 id。
3. 初始化档案、资产说明和注册表记录。

## 单角色场景

输入特征：

- 用户点名已有角色
- 用户描述一个单人动作或情境

处理方式：

1. 读取角色档案与最近回忆。
2. 生成一个像素小剧场。
3. 输出轻交互网页目录与回忆。
```

Expected:

- 文档能指导另一个 Codex 快速判断请求类型。

- [ ] **Step 4: 补充互动与续写模式**

Append:

```markdown
## 双角色互动

输入特征：

- 用户提到两个已存在角色
- 用户强调共享活动、礼物、玩耍、安慰、庆祝等关系事件

处理方式：

1. 同时读取两个角色的档案和近期回忆。
2. 保持双方性格和视觉一致。
3. 在 `interactions/` 下生成场景目录与回忆。

## 基于回忆续写

输入特征：

- 用户提到“延续上次”“继续昨天”“接着之前那次”

处理方式：

1. 优先读取最近相关回忆。
2. 提炼前情和情绪余温。
3. 生成新事件并在回忆中留下下一次续写钩子。
```

Expected:

- 互动和续写两类流程明确，不依赖额外口头说明。

- [ ] **Step 5: 校验参考文档可读性**

Run:

```powershell
Get-Content -Raw 'D:\codex_workspace\mypet\skills\pixel-pet-studio\references\workspace-schema.md' | Out-Null
Get-Content -Raw 'D:\codex_workspace\mypet\skills\pixel-pet-studio\references\prompt-patterns.md' | Out-Null
```

Expected:

- 两份文档都能正常读取。

- [ ] **Step 6: 提交这一块**

Run:

```powershell
git add skills/pixel-pet-studio/references
git commit -m "docs: add pixel pet studio references"
```

Expected:

- Git 提交成功。

## Task 3: 初始化本地角色工作区骨架

**Files:**
- Create: `pets/registry.json`
- Create: `pets/crab-mascot/profile.json`
- Create: `pets/crab-mascot/assets/palette.json`
- Create: `pets/crab-mascot/assets/sprite-spec.json`
- Create: `pets/mochi-cat/profile.json`

- [ ] **Step 1: 创建角色与互动目录**

Run:

```powershell
New-Item -ItemType Directory -Force 'D:\codex_workspace\mypet\pets\crab-mascot\assets'
New-Item -ItemType Directory -Force 'D:\codex_workspace\mypet\pets\crab-mascot\memory'
New-Item -ItemType Directory -Force 'D:\codex_workspace\mypet\pets\crab-mascot\scenes'
New-Item -ItemType Directory -Force 'D:\codex_workspace\mypet\pets\mochi-cat'
New-Item -ItemType Directory -Force 'D:\codex_workspace\mypet\interactions'
```

Expected:

- 工作区基础目录创建完成。

- [ ] **Step 2: 初始化角色注册表**

Write:

```json
{
  "pets": [
    {
      "id": "crab-mascot",
      "name": "小螃蟹",
      "created_at": "2026-04-02T20:00:00+08:00",
      "last_interaction_at": "2026-04-02T20:00:00+08:00",
      "profile_path": "pets/crab-mascot/profile.json"
    },
    {
      "id": "mochi-cat",
      "name": "麻薯猫",
      "created_at": "2026-04-02T20:05:00+08:00",
      "last_interaction_at": "2026-04-02T20:05:00+08:00",
      "profile_path": "pets/mochi-cat/profile.json"
    }
  ]
}
```

Expected:

- JSON 格式正确。
- 两个示例角色都可被技能发现。

- [ ] **Step 3: 写入 `crab-mascot` 角色档案和资产**

Write:

```json
{
  "id": "crab-mascot",
  "name": "小螃蟹",
  "species": "crab",
  "persona_summary": "爱装酷但其实很黏人，喜欢被认真陪伴。",
  "personality": ["嘴硬", "可爱", "爱撒娇", "偶尔爱出风头"],
  "speech_style": "短句、装镇定、被夸时会嘴硬",
  "visual_traits": ["红壳", "圆眼睛", "小钳子", "像素风草帽可选"],
  "default_palette": ["#ff6b6b", "#d9485f", "#fff1cc", "#2f4858"],
  "animation_style": "轻微摇摆、横移、眨眼、挥钳",
  "relationship_notes": []
}
```

Write:

```json
{
  "primary": "#ff6b6b",
  "shadow": "#d9485f",
  "highlight": "#fff1cc",
  "outline": "#2f4858",
  "water": "#6ec5ff",
  "leaf": "#7bc96f"
}
```

Write:

```json
{
  "grid": 16,
  "body": "rounded-shell",
  "eyes": "wide-dot",
  "arms": "mini-claws",
  "props": ["straw-hat", "ice-cream", "leaf-raft"]
}
```

Expected:

- `crab-mascot` 具备稳定设定与可复用视觉约束。

- [ ] **Step 4: 写入 `mochi-cat` 角色档案**

Write:

```json
{
  "id": "mochi-cat",
  "name": "麻薯猫",
  "species": "cat",
  "persona_summary": "软乎乎、安静、很会陪人，也会温柔接住别人的情绪。",
  "personality": ["温柔", "慢热", "观察力强", "喜欢分享零食"],
  "speech_style": "语气轻，喜欢用安抚式表达",
  "visual_traits": ["奶白色", "圆耳朵", "蓬松尾巴", "脸颊有浅粉"],
  "default_palette": ["#fff6ed", "#f6d6c9", "#f29ba7", "#7a6670"],
  "animation_style": "轻轻摇尾、眨眼、歪头、慢慢挪步",
  "relationship_notes": [
    "对小螃蟹有天然包容，会默默陪它玩。"
  ]
}
```

Expected:

- 第二个角色为后续互动提供对照性格。

- [ ] **Step 5: 用 PowerShell 验证 JSON 可解析**

Run:

```powershell
Get-Content 'D:\codex_workspace\mypet\pets\registry.json' | ConvertFrom-Json | Out-Null
Get-Content 'D:\codex_workspace\mypet\pets\crab-mascot\profile.json' | ConvertFrom-Json | Out-Null
Get-Content 'D:\codex_workspace\mypet\pets\crab-mascot\assets\palette.json' | ConvertFrom-Json | Out-Null
Get-Content 'D:\codex_workspace\mypet\pets\crab-mascot\assets\sprite-spec.json' | ConvertFrom-Json | Out-Null
Get-Content 'D:\codex_workspace\mypet\pets\mochi-cat\profile.json' | ConvertFrom-Json | Out-Null
```

Expected:

- 所有 JSON 都能正确解析。

- [ ] **Step 6: 提交这一块**

Run:

```powershell
git add pets interactions
git commit -m "feat: add pixel pet workspace skeleton"
```

Expected:

- Git 提交成功。

## Task 4: 创建单角色示例场景

**Files:**
- Create: `pets/crab-mascot/scenes/2026-04-02-drifting-on-lotus/index.html`
- Create: `pets/crab-mascot/scenes/2026-04-02-drifting-on-lotus/styles.css`
- Create: `pets/crab-mascot/scenes/2026-04-02-drifting-on-lotus/script.js`
- Create: `pets/crab-mascot/scenes/2026-04-02-drifting-on-lotus/scene.json`
- Create: `pets/crab-mascot/memory/2026-04-02-drifting-on-lotus.md`

- [ ] **Step 1: 创建场景目录**

Run:

```powershell
New-Item -ItemType Directory -Force 'D:\codex_workspace\mypet\pets\crab-mascot\scenes\2026-04-02-drifting-on-lotus'
```

Expected:

- 场景目录创建完成。

- [ ] **Step 2: 写入场景结构化数据**

Write:

```json
{
  "title": "荷叶漂流",
  "slug": "2026-04-02-drifting-on-lotus",
  "participants": ["crab-mascot"],
  "premise": "小螃蟹戴着草帽，躺在荷叶上慢慢漂流。",
  "mood": "lazy-summer",
  "props": ["straw-hat", "leaf-raft", "ripple"],
  "animation_beats": ["leaf-sway", "water-ripple", "eye-blink", "claw-wave"],
  "interaction_hooks": ["click-hat", "tap-water"],
  "memory_summary": "今天的小螃蟹假装自己很会度假，实际上一直在等人看它漂流。"
}
```

Expected:

- 场景 JSON 与角色风格一致。

- [ ] **Step 3: 写入示例页面**

Write:

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>小螃蟹的荷叶漂流</title>
  <link rel="stylesheet" href="./styles.css">
</head>
<body>
  <main class="scene">
    <div class="sky"></div>
    <div class="pond">
      <button class="pet-button" id="petButton" type="button" aria-label="和小螃蟹互动">
        <div class="lotus-leaf"></div>
        <div class="crab">
          <div class="hat"></div>
          <div class="shell"></div>
          <div class="eyes"></div>
          <div class="claws"></div>
        </div>
      </button>
      <p class="caption" id="caption">小螃蟹正在假装很懂放松。</p>
    </div>
  </main>
  <script src="./script.js"></script>
</body>
</html>
```

Write:

```css
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: linear-gradient(#b8ecff, #e8fbff 45%, #84d8ff 45%, #4ab2e6 100%);
  font-family: "Microsoft YaHei", sans-serif;
}

.scene {
  width: min(92vw, 720px);
  aspect-ratio: 4 / 3;
  position: relative;
  overflow: hidden;
}

.pet-button {
  position: absolute;
  inset: auto 50% 18% auto;
  transform: translateX(50%);
  background: transparent;
  border: 0;
  cursor: pointer;
}

.lotus-leaf,
.crab,
.hat,
.shell,
.eyes,
.claws {
  image-rendering: pixelated;
}

.lotus-leaf {
  width: 180px;
  height: 60px;
  background: #7bc96f;
  border: 6px solid #2f4858;
  border-radius: 40px;
  animation: leaf-sway 3.2s ease-in-out infinite;
}

.crab {
  position: absolute;
  left: 50%;
  top: -48px;
  width: 96px;
  height: 96px;
  transform: translateX(-50%);
}

.caption {
  position: absolute;
  left: 50%;
  bottom: 6%;
  transform: translateX(-50%);
  color: #17324d;
}

@keyframes leaf-sway {
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50% { transform: translateY(6px) rotate(2deg); }
}
```

Write:

```javascript
const petButton = document.getElementById('petButton');
const caption = document.getElementById('caption');

const lines = [
  '小螃蟹正在假装很懂放松。',
  '它偷偷看了你一眼，又假装是在看云。',
  '草帽歪了一下，它立刻装作没事发生。'
];

let index = 0;

petButton.addEventListener('click', () => {
  index = (index + 1) % lines.length;
  caption.textContent = lines[index];
});
```

Expected:

- 页面可直接打开。
- 点击时文案会变化，满足轻交互要求。

- [ ] **Step 4: 写入回忆文件**

Write:

```markdown
# 荷叶漂流

今天的小螃蟹给自己找了一片刚刚好的荷叶，还认真戴上了草帽。它嘴上像是在说自己只是随便漂一会儿，实际上漂出去没多久就开始偷偷等人来看。

风吹过来的时候，荷叶会轻轻晃，它的小钳子也跟着晃一下，像是在偷偷招手。被点到的时候，它会装作若无其事地换一句台词，但那种“你有在看我吧”的期待根本藏不住。

也许下一次，可以给它带一支冰淇淋，或者找个愿意陪它一起漂流的人。
```

Expected:

- 回忆文件保留情绪余温，并留下续写钩子。

- [ ] **Step 5: 本地验证页面文件存在**

Run:

```powershell
Get-ChildItem 'D:\codex_workspace\mypet\pets\crab-mascot\scenes\2026-04-02-drifting-on-lotus'
Get-Content 'D:\codex_workspace\mypet\pets\crab-mascot\scenes\2026-04-02-drifting-on-lotus\scene.json' | ConvertFrom-Json | Out-Null
```

Expected:

- 目录内存在 4 个场景文件。
- `scene.json` 可解析。

- [ ] **Step 6: 提交这一块**

Run:

```powershell
git add pets/crab-mascot
git commit -m "feat: add drifting crab sample scene"
```

Expected:

- Git 提交成功。

## Task 5: 创建双角色互动示例场景

**Files:**
- Create: `interactions/crab-mascot__mochi-cat/2026-04-03-ice-cream-share/index.html`
- Create: `interactions/crab-mascot__mochi-cat/2026-04-03-ice-cream-share/styles.css`
- Create: `interactions/crab-mascot__mochi-cat/2026-04-03-ice-cream-share/script.js`
- Create: `interactions/crab-mascot__mochi-cat/2026-04-03-ice-cream-share/scene.json`
- Create: `interactions/crab-mascot__mochi-cat/2026-04-03-ice-cream-share/memory.md`

- [ ] **Step 1: 创建互动目录**

Run:

```powershell
New-Item -ItemType Directory -Force 'D:\codex_workspace\mypet\interactions\crab-mascot__mochi-cat\2026-04-03-ice-cream-share'
```

Expected:

- 互动目录创建完成。

- [ ] **Step 2: 写入互动场景数据**

Write:

```json
{
  "title": "一起分冰淇淋",
  "slug": "2026-04-03-ice-cream-share",
  "participants": ["crab-mascot", "mochi-cat"],
  "premise": "小螃蟹和麻薯猫一起坐在台阶边分一支快要融化的冰淇淋。",
  "mood": "gentle-playful",
  "props": ["ice-cream", "summer-step", "shared-spoon"],
  "animation_beats": ["tail-sway", "claw-tap", "blink-sync", "ice-cream-wobble"],
  "interaction_hooks": ["tap-ice-cream", "tap-left-character", "tap-right-character"],
  "memory_summary": "麻薯猫把最后一口甜筒留给了嘴硬的小螃蟹，小螃蟹嘴上不说，心里已经把这件事记很久了。"
}
```

Expected:

- 双角色互动结构清晰，能体现关系推进。

- [ ] **Step 3: 写入互动页面和脚本**

Write:

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>一起分冰淇淋</title>
  <link rel="stylesheet" href="./styles.css">
</head>
<body>
  <main class="stage">
    <div class="characters">
      <button id="crab" type="button">小螃蟹</button>
      <button id="iceCream" type="button">冰淇淋</button>
      <button id="cat" type="button">麻薯猫</button>
    </div>
    <p id="memoryLine">冰淇淋快化了，它们却都想把甜的那一口让给对方。</p>
  </main>
  <script src="./script.js"></script>
</body>
</html>
```

Write:

```css
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: linear-gradient(#ffd8a8, #fff2d8);
  font-family: "Microsoft YaHei", sans-serif;
}

.stage {
  width: min(92vw, 720px);
  min-height: 420px;
  display: grid;
  align-content: center;
  gap: 24px;
  text-align: center;
}

.characters {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 20px;
  align-items: end;
}

button {
  min-height: 140px;
  border: 4px solid #6f4e37;
  background: #fffaf0;
  cursor: pointer;
  font-size: 20px;
}
```

Write:

```javascript
const memoryLine = document.getElementById('memoryLine');

document.getElementById('crab').addEventListener('click', () => {
  memoryLine.textContent = '小螃蟹先嘴硬地说自己不爱吃甜的，下一秒又偷看了冰淇淋一眼。';
});

document.getElementById('cat').addEventListener('click', () => {
  memoryLine.textContent = '麻薯猫把冰淇淋往中间推了推，像是在说“我们一起吃刚刚好”。';
});

document.getElementById('iceCream').addEventListener('click', () => {
  memoryLine.textContent = '融化的甜味让它们都安静了几秒，这一口像一个小小的夏天。';
});
```

Expected:

- 三个按钮都能改变场景文案。
- 互动逻辑能体现双角色关系。

- [ ] **Step 4: 写入互动回忆**

Write:

```markdown
# 一起分冰淇淋

今天很热，热到连台阶边的影子都软软的。小螃蟹和麻薯猫坐在一起分一支快化掉的冰淇淋，本来谁都说自己不在意最后那一口，结果谁都想让给对方。

麻薯猫把甜筒往中间轻轻推过去，小螃蟹表面上还在逞强，眼神却已经出卖了它。最后那口甜味像是被它们一起记住了，不只是因为好吃，而是因为那种被轻轻照顾到的感觉。

也许下一次，它们可以一起在晚风里散步，再买一支不会那么快融化的冰淇淋。
```

Expected:

- 回忆文件既写事件，也写关系推进。

- [ ] **Step 5: 验证互动目录**

Run:

```powershell
Get-ChildItem 'D:\codex_workspace\mypet\interactions\crab-mascot__mochi-cat\2026-04-03-ice-cream-share'
Get-Content 'D:\codex_workspace\mypet\interactions\crab-mascot__mochi-cat\2026-04-03-ice-cream-share\scene.json' | ConvertFrom-Json | Out-Null
```

Expected:

- 目录内存在 5 个互动文件。
- `scene.json` 可解析。

- [ ] **Step 6: 提交这一块**

Run:

```powershell
git add interactions pets/mochi-cat
git commit -m "feat: add pet interaction sample"
```

Expected:

- Git 提交成功。

## Task 6: 整体验证与文档收尾

**Files:**
- Modify: `skills/pixel-pet-studio/SKILL.md`
- Modify: `skills/pixel-pet-studio/references/workspace-schema.md`
- Modify: `skills/pixel-pet-studio/references/prompt-patterns.md`

- [ ] **Step 1: 检查技能与参考文档的一致性**

Run:

```powershell
Get-Content -Raw 'D:\codex_workspace\mypet\skills\pixel-pet-studio\SKILL.md'
Get-Content -Raw 'D:\codex_workspace\mypet\skills\pixel-pet-studio\references\workspace-schema.md'
Get-Content -Raw 'D:\codex_workspace\mypet\skills\pixel-pet-studio\references\prompt-patterns.md'
```

Expected:

- 技能正文和参考文档没有互相矛盾的字段名或目录约定。

- [ ] **Step 2: 检查示例数据与参考文档的一致性**

Run:

```powershell
Get-Content 'D:\codex_workspace\mypet\pets\registry.json' | ConvertFrom-Json | Out-Null
Get-Content 'D:\codex_workspace\mypet\pets\crab-mascot\profile.json' | ConvertFrom-Json | Out-Null
Get-Content 'D:\codex_workspace\mypet\pets\mochi-cat\profile.json' | ConvertFrom-Json | Out-Null
Get-Content 'D:\codex_workspace\mypet\pets\crab-mascot\scenes\2026-04-02-drifting-on-lotus\scene.json' | ConvertFrom-Json | Out-Null
Get-Content 'D:\codex_workspace\mypet\interactions\crab-mascot__mochi-cat\2026-04-03-ice-cream-share\scene.json' | ConvertFrom-Json | Out-Null
```

Expected:

- 所有示例数据都能被解析。

- [ ] **Step 3: 运行最终 Git 状态检查**

Run:

```powershell
git status --short
```

Expected:

- 只剩下本任务中预期的未提交修改，或工作区已干净。

- [ ] **Step 4: 提交收尾调整**

Run:

```powershell
git add skills pets interactions docs
git commit -m "docs: finalize pixel pet studio setup"
```

Expected:

- Git 提交成功。

## 自检

### Spec Coverage

- 设计文档中的技能定位、请求类型、目录结构、数据模型、行为约束、MVP 范围，都有对应任务覆盖。
- “中文文档”“本地角色记录”“双角色互动”“回忆沉淀”“HTML/CSS/JS 可运行目录”都已在任务中落地。

### Placeholder Scan

- 本计划未使用 `TODO`、`TBD`、`implement later` 等占位词。
- 每个任务都给出了具体文件、代码片段、命令和预期结果。

### Type Consistency

- `registry.json`、`profile.json`、`scene.json` 的字段名在各任务中保持一致。
- 目录命名规则统一使用 `kebab-case` 和 `YYYY-MM-DD-scene-slug`。

