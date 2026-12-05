# 02 · 最小 ReAct

一个 Agent、两个工具、一份配置。跑通它，就理解了 NAT 的核心循环。

## 跑

```bash
export NVIDIA_API_KEY=<你的密钥>
pip install "nvidia-nat[langchain]"
nat run --config_file examples/02-hello-react/config.yml --input "What is LangSmith?"
```

## 看什么

把 `verbose` 打开后，控制台会打出 ReAct 的每一步：`Thought` → `Action` → `Action Input` → `Observation` → 再 `Thought`。**这段输出就是 ReAct 范式的全部**——推理与行动交替，每次行动的结果回灌给模型。

## 三个观察点

1. **`description` 决定选不选这个工具。** 把 `webpage_query` 的 description 改成"查天气用"，再问 LangSmith 的问题，模型就会绕开它。工具路由是纯文本匹配，不是语义理解。
2. **`max_tool_calls: 5` 是刹车。** 去掉它默认 15。模型陷入"再查一次"的循环时，这个值决定你要等 5 次还是 15 次 LLM 调用。
3. **`current_datetime` 没写 description。** 内置函数自带描述。这也是为什么"自己写的工具必须写 description，内置工具可以不写"。

## 换成 Tool Calling

把这个 demo 的 `workflow._type` 改成 `tool_calling_agent`，其余不动。如果模型支持 function calling，行为会明显更稳——因为工具参数由协议约束，不再靠模型输出特定文本格式。详见 03。
