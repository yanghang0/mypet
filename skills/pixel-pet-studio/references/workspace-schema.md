# 工作区结构

## 根目录

- `pets/`：角色档案、单角色场景和角色回忆
- `interactions/`：双角色或多角色互动场景

## 角色目录

每个角色目录至少包含：

- `profile.json`：角色身份、性格和视觉约束
- `assets/`：配色、精灵约束和复用素材描述
- `scenes/`：单角色场景目录
- `memory/`：该角色的回忆记录

## 命名规则

- 角色目录使用 kebab-case，例如 `crab-mascot`
- 场景目录使用 `YYYY-MM-DD-scene-slug`
- 双角色互动目录使用 `pet-a__pet-b`

## 数据文件职责

### `pets/registry.json`

记录所有角色的：

- `id`
- `name`
- `created_at`
- `last_interaction_at`
- `profile_path`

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

### `memory/*.md`

使用自然语言记录：

1. 这次发生了什么
2. 角色当时的情绪和互动细节
3. 这次最值得记住的瞬间
4. 下一次可继续创作的钩子

## 输出目录职责

### 单角色场景

放在：

- `pets/<pet-id>/scenes/<scene-slug>/`

### 多角色互动

放在：

- `interactions/<pet-a>__<pet-b>/<scene-slug>/`

## 最低文件要求

每个场景目录至少包含：

- `index.html`
- `styles.css`
- `script.js`
- `scene.json`

如果需要补充情感沉淀，再写：

- `memory.md` 或角色目录中的 `memory/*.md`
