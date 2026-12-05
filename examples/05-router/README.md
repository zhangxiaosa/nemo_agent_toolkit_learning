# 05 · Router 分流

一次路由、一次执行。决策错了就没有第二次机会——这是它和 ReAct 的根本差别。

## 跑

```bash
nat run --config_file examples/05-router/config.yml --input "帮我看下这个报错怎么修"
# 再试试
nat run --config_file examples/05-router/config.yml --input "帮我把这段话翻译成英文"
nat run --config_file examples/05-router/config.yml --input "pod 一直 CrashLoopBackOff 怎么办"
```

## 为什么 `description` 是它唯一重要的参数

Router 选分支的依据只有 `description`。看这三个：

- `code_advisor`：编程与报错排查
- `infra_advisor`：服务器、部署、容器、网络
- `doc_advisor`：文档写作、翻译、润色

它们**互斥**且都给了具体边界。如果把 `code_advisor` 改成"处理技术问题"，那么"pod 崩了"两条都能命中，路由结果就变成随机——这是 Router 最常见的失败模式。

## 什么时候该用 Router

- 请求类型在入口就能分清（客服分流、工单派发、意图识别）
- 各类型的处理流程完全不同，不需要共享上下文
- 想省掉"让 Agent 自己决定该干嘛"的不确定性

不适合：需要多步协作、需要中途换策略、或者请求类型本身就是模糊的。

## 组合玩法

Router 常作为**最外层**，里面接 Sequential 或 Agent：

```yaml
workflow: router_agent
  branches: [simple_qa, deep_research, report_pipeline]
```

这样"该走哪条路"由 Router 一次判定，"这条路怎么走"由内部组件决定。外层确定性、内层灵活性——这是生产系统里比较稳的分层方式。
