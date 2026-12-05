# 08 · 发布为 MCP 服务器

一份配置，两种身份：既是能跑的工作流，也是能被外部调用的 MCP 服务。

## 跑

```bash
# 身份一：本地跑
nat run --config_file examples/08-mcp-server/config.yml --input "现在几点"

# 身份二：起 MCP 服务（默认 9901）
nat mcp serve --config_file examples/08-mcp-server/config.yml

# 只发布部分工具
nat mcp serve --config_file examples/08-mcp-server/config.yml --tool_names calculator

# 换端口 / 起在 0.0.0.0 供网络访问
nat mcp serve --config_file examples/08-mcp-server/config.yml --host 0.0.0.0 --port 9901 --name "Demo Tools"
```

发布后端点：`http://localhost:9901/mcp`（streamable-http）。

## 挂到自定义路径

命令行不给这个参数，要改配置里的前端：

```yaml
general:
  front_end:
    _type: mcp
    base_path: /agent        # 变成 http://host:9901/agent/mcp
```

## 两套运行时别搞混

| | SDK 运行时 | FastMCP 运行时 |
|---|---|---|
| 命令 | `nat mcp serve` | `nat fastmcp server run` |
| 端口 | 9901 | 9902 |
| 成熟度 | 可用 | 依赖 FastMCP3 beta，不建议生产 |

## 安全提醒

- **SSE 传输不支持鉴权**。生产必须用 `streamable-http` 并配认证。
- 发布出去的是**工作流里全部工具**。起服务前用 `--tool_names` 白名单收窄，别把内部工具全暴露。
- 一旦对外可达，就等于给了对方一个能跑你工作流的入口。要限流、要审计，别直接挂公网。
