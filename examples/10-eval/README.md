# 10 · 评测回归

跑数据集、打分、落盘。三行命令，但产物值得逐一看。

## 跑

```bash
pip install "nvidia-nat[eval]"
nat eval --config_file examples/10-eval/config.yml

# 多次重复（抗单次波动）
nat eval --config_file examples/10-eval/config.yml --reps 3

# 临时压低并发，避开 429
nat eval --config_file examples/10-eval/config.yml --override eval.general.max_concurrency 1
```

## 产物清单

| 文件 | 用途 |
|---|---|
| `workflow_output.json` | 逐条结果 + 中间步骤。排错第一站 |
| `config_original.yml` | 原始配置快照 |
| `config_effective.yml` | 叠加命令行覆盖后的**实际**配置 |
| `config_metadata.json` | 参数与时间戳 |
| `accuracy_output.json` | 逐条分数 + 理由 + 平均分 |

**三份 config 快照**是这套体系最实用的设计。Agent 评测最大的痛点是"这个分怎么来的"，这里把原始 / 生效 / 参数全存下来，配合 `--reps` 基本能复现。

## 数据集长什么样

```json
[{ "id": "1", "question": "...", "answer": "..." }]
```

三个字段就够。支持 `json` / `jsonl` / `csv` / `xls` / `parquet` / `custom`（自定义 loader 走插件注册）。

## 两类评估器问的是不同问题

- **Ragas**（`AnswerAccuracy` / `ResponseGroundedness` / `ContextRelevance`）：答案对不对、有没有依据
- **Trajectory**：**过程**对不对——中间步骤序列是否合理

后者对"答案蒙对但过程荒谬"是唯一有效手段，但会大量调用 LLM，容易撞 429。先用小数据集试。

## 一个容易被忽略的能力

```bash
nat eval --config_file config.yml --endpoint http://remote:8000
```

工作流跑在远端服务器，评测在本地做。适合"生产环境不能停，但我想拿线上配置跑一遍回归"。注意此时保存的配置只反映评测侧（数据集、评估器、端点），**远端的工作流配置要另外留档**。
