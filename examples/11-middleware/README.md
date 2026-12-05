# 11 · 中间件三件套

缓存、超时、熔断——三种"每个函数都要写一遍"的横切逻辑，改成在 YAML 里挂载。

## 跑

```bash
nat run --config_file examples/11-middleware/config.yml --input "现在几点"
# 再跑一次同样的输入，观察第二次是否跳过 LLM 调用
```

## 四段式模型

中间件是洋葱结构：`Preprocess → Call Next → Postprocess → Continue`。多层叠加时，进来自外向内，出去自内向外。

## `enabled_mode: eval` 这个取值

```yaml
eval_cache:
  _type: cache
  enabled_mode: eval
```

它只在 `Context.is_evaluating` 为真时生效——也就是**跑 `nat eval` 的时候**。这个设计很实用：评测要重复跑同一批数据，缓存能把成本降一个数量级；但生产调用不该被缓存，否则用户拿到的是过期答案。

## 熔断的三态

```
CLOSED ──连续失败 3 次──▶ OPEN
                          │ 等 60s
                          ▼
                       HALF_OPEN ──探测成功 1 次──▶ CLOSED
```

- **CLOSED**：正常放行，失败累加计数
- **OPEN**：直接抛 `CircuitBreakerOpenError`，**不执行下游**
- **HALF_OPEN**：只放有限探测请求，其余短路；探测抛 `CancelledError` 不计入失败

有个实现细节值得知道：**熔断状态按工具 / 目标函数独立追踪**。一个下游挂了不会连带熔断别的工具。

## 关于 `is_final`

```yaml
middleware:
  logger:
    _type: my_logger
    is_final: true        # 每个函数最多一个，且必须排最后
```

放错位置或写多个，构建期直接 `ValueError`。它的语义是"链条终点"，默认不调 `call_next`。

## 三个参数的实用取值

| 参数 | 建议 | 理由 |
|---|---|---|
| `timeout` | 比 P99 略大 | 太紧会误杀正常慢请求 |
| `failure_threshold` | 3–5 | 太小会被偶发错误触发 |
| `cooldown_period` | 30–60s | 太短等于没熔断，太长恢复慢 |
