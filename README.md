# NVIDIA NeMo Agent Toolkit 调研笔记

按模块拆解的 NVIDIA NeMo Agent Toolkit（v1.9）架构文档。每个模块一个独立 HTML 页面，共享一套目录与样式，打开 `index.html` 即可全站浏览。

## 这是什么

不是官方文档的翻译，而是**按工程视角重排的拆解**：把散落在 60+ 页官方文档里的内容，按「配置 → 函数 → 模型 → 编排 → 协议 → 运行 → 观测 → 评测 → 微调 → 扩展 → 选型」重新组织成 13 篇，每篇聚焦一个机制，配图、配置片段与取舍判断。

## 重要前提

> **上游已弃用。** NVIDIA 于 2026 年 10 月将 NeMo Agent Toolkit 标记为 deprecated，计划 2026 年底 EOL，并给出三条迁移路径：NeMo Relay（可观测 / 中间件 / 治理）、NeMo Helix（统一 CLI：评测、优化、加固）、NeMo Fabric（统一 Agent 执行接口）。
>
> 因此本仓库的价值在于**理解设计模式**，不作为长期技术选型依据。选型结论见第 13 篇。

## 目录结构

```
.
├── index.html                    # 首页 · 模块地图 · 三条阅读路径
├── 01-overview.html              # 项目定位与架构总览
├── 02-install.html               # 安装、CLI 与快速上手
├── 03-config.html                # 配置模型：一份 YAML 定义一切
├── 04-functions.html             # 函数与函数组
├── 05-models.html                # 模型与数据层（LLM/Embedder/Retriever/Memory/Object Store）
├── 06-agents.html                # Agent 与执行器（九种编排范式）
├── 07-protocols.html             # MCP 与 A2A 双协议
├── 08-serving.html               # 运行、API 服务与 UI
├── 09-observability.html         # 可观测性与中间件
├── 10-evaluation.html            # 评测、剖析与容量规划
├── 11-finetuning.html            # 微调与强化学习闭环
├── 12-extend.html                # 插件体系与自定义组件
├── 13-strategy.html              # 与 Intel EAT 的对比与选型
└── assets/
    ├── style.css                 # 全站样式
    ├── nav.js                    # 导航数据与侧边栏渲染
    └── app.js                    # 代码复制、阅读进度、移动端抽屉
```

## 本地查看

纯静态页面，无需构建。直接双击 `index.html`，或在目录下起一个静态服务器：

```bash
python3 -m http.server 8000
# 然后访问 http://localhost:8000
```

页面通过 `<script src>` 加载导航数据，`file://` 协议下也能正常工作。

## 阅读建议

- **快速判断值不值得学**：01 → 06 → 13
- **上手搭一个工作流**：02 → 03 → 04/05 → 08
- **做平台与治理**：07 → 09 → 10 → 12

## 内容口径

- 技术事实来源于 `docs.nvidia.com/nemo/agent-toolkit/latest`（v1.9）与 `NVIDIA/NeMo-Agent-Toolkit` 仓库公开资料。
- 代码片段取自官方示例配置，保留原始字段名与默认值。
- 第 13 篇中与 Intel Enterprise Agent Toolkit 的对比、以及各项取舍判断，为分析观点，非任一厂商官方结论。

---

整理时间：2026-12