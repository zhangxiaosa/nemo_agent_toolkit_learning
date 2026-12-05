# 09 · A2A 跨 Agent 委派

MCP 传递的是**工具**（函数签名 + 返回值），A2A 传递的是**任务**（自然语言目标 + 结果）。这个 demo 演示后者。

## 跑（两个终端）

```bash
pip install "nvidia-nat[a2a]" "nvidia-nat[langchain]"

# 终端 A：把"汇率 Agent"发布成 A2A 服务
nat a2a serve --config_file examples/09-a2a-server.yml \
  --port 11000 --name "Currency Agent" \
  --description "查询与换算货币汇率，支持 USD/CNY/EUR/JPY。"

# 终端 B：委派任务给它
nat run --config_file examples/09-a2a/config.yml --input "100 美元能换多少人民币"
```

## 那个必须知道的约束

`a2a_client` 是 **per-user 函数组**：每个用户独立连接、独立鉴权、独立会话。因此：

```yaml
workflow:
  _type: per_user_react_agent   # ✓ 可以用
  # _type: react_agent          # ✗ 会失败
```

共享版 `react_agent` 不能直接用 A2A client。报错信息通常不会明说原因，只会说"函数组不可用"，很容易查半天。要用共享工作流，就得自己用 `@register_per_user_function` 注册一个。

## 发现机制：Agent Card

A2A 的发现靠一个公开 JSON：

```
http://localhost:11000/.well-known/agent-card.json
```

先 `curl` 一下看看内容。里面描述了对方能做什么、需要什么鉴权。**Agent Card 本身不需要认证**——这是有意的设计：让客户端先匿名读卡、知道该怎么认证，再发起流程，避免"想连却不知道认证方式"的死锁。

`--name` 和 `--description` 会写进 Agent Card。上游 Agent 就靠这两段文字决定要不要把任务派给你，所以别写"测试服务"。

## MCP 还是 A2A

| 对方提供的是 | 用 |
|---|---|
| 确定性能力：查库、读文件、调 API | MCP |
| 一个会思考的 Agent：输入是目标，输出是结果 | A2A |

实践中常叠加：A2A 把你发布出去，你内部用 MCP 接工具。协议是分层的，不是二选一。
