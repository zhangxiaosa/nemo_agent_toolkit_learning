# 01 · 零成本冒烟

不花一分钱验证"环境 + 配置加载 + 执行链路"是否正常。

## 跑

```bash
pip install nvidia-nat
nat run --config_file examples/01-smoke/config.yml --input "hello"
```

## 期望

控制台打印 `Workflow Result:`，内容就是 `response_seq` 里的第一条。多跑几次会依次取后续几条——这是它的设计：**确定性、可循环、零外部依赖**。

## 为什么值得单独放一个 demo

Agent 调试最浪费时间的场景是"分不清是代码错还是密钥错"。先用假模型把链路跑通，再换真模型，能把问题一刀切开。

`nat_test_llm` 也是官方推荐的 CI 用法：固定响应序列 + 固定延迟，让"路由有没有走对、工具有没有被调用、重试有没有触发"变成可断言的测试，而不是断言一段不可复现的文本。

## 改一改

- 把 `delay_ms` 改成 `800`，再跑 `nat serve`，观察 UI 里的流式输出节奏。
- 把 `workflow._type` 换成 `react_agent` 并加 `tool_names: [current_datetime]`，就能看到假模型完全不会调用工具——因为它没有工具调用能力。这正好说明**Agent 能不能干活，取决于模型的函数调用能力，而不是框架**。
