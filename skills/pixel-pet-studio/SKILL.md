---
name: pixel-pet-studio
description: Use when Codex needs to create or continue a local pixel-pet character workspace, generate HTML/CSS/JS pixel animation scenes, preserve character continuity, write interaction memories, or build companion-style scenes around one or more recurring pet characters
---

# Pixel Pet Studio

## 概述

使用这个技能来维护本地像素宠物角色宇宙。先读取已有角色档案、场景和回忆，再生成新的像素小剧场、互动页面与回忆记录。

目标不是一次性生成一个网页，而是在本地持续积累角色、关系和陪伴感。

## 请求类型

### 1. 创建新角色

适用输入：

- “帮我创建一个像素宠物，小螃蟹，爱装酷但其实很黏人”
- “做一个新的像素主角，像一只软乎乎的猫”

处理重点：

1. 生成稳定的角色 id。
2. 创建角色目录和基础档案。
3. 初始化注册表和资产说明。

### 2. 单角色场景

适用输入：

- “让 crab-mascot 戴草帽在荷叶上漂流”
- “让麻薯猫在窗边打瞌睡”

处理重点：

1. 读取角色档案与最近回忆。
2. 生成一个可直接打开的像素动画目录。
3. 同步写入场景数据和回忆。

### 3. 双角色互动

适用输入：

- “让 crab-mascot 和 mochi-cat 一起分冰淇淋”
- “让两个角色一起玩一个小互动”

处理重点：

1. 同时读取双方档案和最近回忆。
2. 保持双方性格、配色和关系延续。
3. 在 `interactions/` 下生成互动目录和回忆。

### 4. 基于回忆续写

适用输入：

- “延续它们上次的夏夜散步”
- “接着之前那次冰淇淋互动继续写”

处理重点：

1. 优先读取最近相关回忆。
2. 提炼前情、情绪和未完成的钩子。
3. 生成新的场景，并在结尾留下下一次可续写的记忆点。

## 工作区读写顺序

按以下顺序读取和更新本地世界状态：

1. 读取 `pets/registry.json`
2. 读取相关 `profile.json`
3. 读取最近相关的 `memory/*.md`
4. 必要时读取最近的 `scene.json`
5. 生成新的场景目录
6. 写入新的 `scene.json`
7. 写入新的回忆文件
8. 更新注册表和必要的关系备注

## 执行规则

1. 先识别请求类型：新角色、单角色场景、双角色互动、基于回忆续写。
2. 优先复用已有角色设定，不随意漂移外观、性格和说话方式。
3. 默认输出可本地直接打开的 `HTML + CSS + JS` 场景目录，而不是视频。
4. 默认提供轻交互，不生成纯静态展示页。
5. 每次场景生成后必须同步写入 `scene.json` 与回忆文件。
6. 如果用户未明确指定角色，但语义明显在延续旧角色，先扫描本地档案与最近回忆再决定是否创建新角色。
7. 如果上下文不足以稳定续写，明确说明假设，禁止悄悄改变既有角色设定。
8. 回忆内容要有陪伴感，但避免空泛抒情，优先记录具体事件、情绪和下一次互动钩子。

## 输出要求

### 场景目录

每个新场景至少输出：

- `index.html`
- `styles.css`
- `script.js`
- `scene.json`

### 数据文件

生成和续写时要保持以下文件约定：

- `pets/registry.json`：角色登记入口
- `profile.json`：角色身份和视觉约束
- `scene.json`：结构化场景数据
- `memory/*.md`：自然语言回忆

### 页面质量

1. 页面必须能本地直接打开。
2. 视觉上保持像素小剧场氛围，而不是普通信息页。
3. 交互要轻巧，例如点击切换文案、点击角色得到反馈、触发简单动作。
4. 代码结构要便于下次继续扩写同一个角色宇宙。

## 参考文件

需要目录和字段约定时，读取：

- `references/workspace-schema.md`

需要从自然语言判断场景类型和输出风格时，读取：

- `references/prompt-patterns.md`
