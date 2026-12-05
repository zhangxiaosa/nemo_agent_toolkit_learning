# 03 · Tool Calling + 函数组

这个 demo 演示两层结构：**外层 Agent 把内层 Agent 当工具用**。因为 Agent 在 NAT 里就是函数，嵌套不需要任何额外机制。

## 跑

```bash
nat run --config_file examples/03-calculator/config.yml --input "3 乘以 7 再加 2 是多少"
```

## 结构

```
workflow: tool_calling_agent
├── math_agent        ← 一个完整 Agent，被当成工具
│   └── calculator    ← 函数组，内含 add/multiply/...
└── current_datetime
```

## 三个要点

1. **`calculator` 是函数组，不是函数。** 它在配置里独立成段，通过 `tool_names` 整体引用；也可以只引其中一个，写 `calculator__add`（双下划线）。
2. **`math_agent` 有 `description`。** 当它被上层当工具时，这段文字就是路由依据。"Useful for arithmetic" 这种写法要具体到能力边界，否则上层会拿它算日期。
3. **`handle_tool_errors: true`** 让工具失败变成"告诉模型你搞错了"而不是"整个工作流崩"。生产上默认建议开，否则一次除零能打断整条会话。

## 为什么用 tool_calling_agent 而不是 ReAct

`calculator` 返回的是结构化数值，ReAct 的文本解析容易把 `42` 读成 `"42"` 再传给下一个工具，引发类型错误。Tool Calling 直接用 JSON schema 传参，这类问题不存在。

代价是**模型必须支持 function calling**。不支持就只能退回 ReAct。
