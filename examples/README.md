# 示例与 Demo

13 个最小配置骨骼。每个目录只放"跑起来需要的最小集合"：一份 `config.yml`，外加必要的 Python 或数据集。

**这些不是能直接上生产的工程**，是从官方文档结构里抠出来的最小可读样例，目的是让你照着改，而不是照抄。

## 重要前提

> NeMo Agent Toolkit 已于 2026-10 弃用、2026 年底 EOL。下面的配置用来理解机制，不要当成长期依赖。

## 运行前

```bash
uv pip install "nvidia-nat[langchain]"     # Agent 类 demo 必需
export NVIDIA_API_KEY=<build.nvidia.com 申请的密钥>
```

在**仓库根目录**执行命令，用 `--config_file` 指到具体目录，例如：

```bash
nat run --config_file examples/02-hello-react/config.yml --input "What is LangSmith?"
```

## Demo 清单

| # | 目录 | 演示什么 | 需要密钥 | 依赖 |
|---|------|---------|---------|------|
| 01 | `01-smoke` | 零成本冒烟：测试 LLM + 确定性输出 | 否 | 核心包 |
| 02 | `02-hello-react` | 最小 ReAct，两个工具 | 是 | langchain |
| 03 | `03-calculator` | Tool Calling + 函数组 | 是 | langchain |
| 04 | `04-sequential` | 确定性流水线，不用 LLM 调度 | 是 | langchain |
| 05 | `05-router` | 单轮路由分流 | 是 | langchain |
| 06 | `06-parallel` | 扇出多视角、扇入拼接 | 是 | langchain |
| 07 | `07-mcp-client` | 作为 MCP 宿主接远程工具 | 视上游 | mcp |
| 08 | `08-mcp-server` | 把自己的工具发布成 MCP | 是 | mcp |
| 09 | `09-a2a` | 跨 Agent 委派（per-user） | 是 | a2a、langchain |
| 10 | `10-eval` | 数据集回归 + 评估器 | 是 | eval |
| 11 | `11-middleware` | 缓存 / 超时 / 熔断三件套 | 是 | langchain |
| 12 | `12-plugin` | 自己写一个函数插件 | 否 | 核心包 |
| 13 | `13-langgraph` | 包装已有 LangGraph 图 | 视图而定 | langchain |

## 三个"必踩"的坑

1. **`nat: command not found`** —— 装的是 `nvidia-nat-core` 而不是元包，或者 venv 没激活。
2. **跑起来没反应、不报错** —— 八成是 `NVIDIA_API_KEY` 没进环境；`${VAR}` 未设置时是**静默空串**，不会中断加载。
3. **`_type: xxx` 找不到类型** —— 对应 extra 没装。先跑 `nat info components -t function` 和 `-t function_group` 看环境里到底有什么。

## 建议的阅读顺序

先跑 01（确认环境通）→ 02（确认模型通）→ 03（确认工具通）→ 再看 04/05/06（三种确定性编排）→ 最后 07–13（协议、评测、扩展）。

---
整理时间：2026-12
