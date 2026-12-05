# 13 · 包装已有的 LangGraph 图

存量工程不想重写，但又想拿到 NAT 的评测、追踪、MCP 发布能力——`langgraph_wrapper` 就是干这个的。

## 跑

```bash
export OPENAI_API_KEY=<你的密钥>          # graph.py 里的 ChatOpenAI 要用
pip install "nvidia-nat[langchain]" langgraph langchain-openai

nat run --config_file examples/13-langgraph/config.yml \
  --input "把这段话整理成邮件：项目延期两周"
```

## `dependencies` 那一行怎么写

```yaml
dependencies: ["path/to/file.py:function_name"]
```

冒号后面是**返回已编译图的工厂函数名**，不是变量名。文件路径相对于执行 `nat` 的目录，不是配置文件所在目录——这点很容易搞错，建议一律写从仓库根开始的相对路径。

`graph: graph` 是给这个图起的名字，会出现在日志和追踪里。

## 为什么这个能力值得单独说

NAT 的组件都是函数，LangGraph 的图也是函数（输入 state、输出 state）。两者语义天然接近，所以包装很薄。这意味着：

- 你已经写好的 ReAct 图、多 Agent 图、人工审批图，都能原地复用
- 包装后它自动获得 profiler 追踪、eval 打分、MCP 发布
- 外层还能用 NAT 的原生 Agent 去调度它（就是这个 demo 的做法）

## 边界在哪

`env:` 那一段只负责把环境变量注入图运行时的上下文，**不处理图的内部依赖注入**。如果你的图依赖一个数据库连接池，得自己在工厂函数里建，或者用 `builder` 拿 NAT 的资源。

另一个现实问题：LangGraph 的 state 是 `TypedDict`，NAT 的输入输出是字符串。中间的类型转换由 wrapper 承担，遇到复杂 state（比如带 list 的 messages）时，建议把图设计成"单字符串进、单字符串出"的形态，最省事。

## 一句话总结这个 demo

存量资产不用重写，套一层壳就能进新体系。这是所有框架迁移里性价比最高的一步。
