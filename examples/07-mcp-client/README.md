# 07 · 作为 MCP 宿主

NAT 连别的 MCP 服务器，把远端工具当本地函数用。

## 跑

```bash
pip install "nvidia-nat[mcp]"

# 终端 A：起一个 MCP server（用的是 08 的配置）
nat mcp serve --config_file examples/08-mcp-server/config.yml

# 终端 B：当宿主
nat run --config_file examples/07-mcp-client/config.yml --input "现在几点"
```

## 三个配置点

**传输方式**决定怎么连：

| transport | 需要什么 | 用在哪 |
|---|---|---|
| `streamable-http` | `url` | 生产默认，支持鉴权 |
| `sse` | `url` | 兼容旧服务器，**不支持鉴权**，只能本地 |
| `stdio` | `command` / `args` / `env` | 本地进程，如 `command: python` |

**`include`** 是白名单。不写就拿到全部工具——这在生产上很危险，等于把远端的全部能力交给你的 Agent。

**`tool_overrides`** 是最容易被忽略但收益最大的一项。MCP 服务端给的 description 通常偏技术、面向人。改写成"什么时候该用"，选工具的准确率会明显变化。

## 命名规则（踩坑点）

- 整体引用：`tool_names: [local_mcp]`
- 单引一个：`tool_names: [local_mcp__calculator]`
- 如果远端那个工具本身又是函数组：`local_mcp__calc_group__add`（三层）

规则是**只要跨过函数组边界就必须写全名**。报"找不到工具"时先检查这一条。

## 调试

连不上时按顺序查：`nat mcp serve` 真的在跑吗（`curl localhost:9901/mcp`）→ 端口对得上吗 → `include` 里的名字和远端一致吗（用 MCP Inspector 或服务端日志核对）。
