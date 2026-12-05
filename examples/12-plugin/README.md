# 12 · 自己写一个函数插件

从零加一个工具类型，让它像内置工具一样在 YAML 里被 `_type` 引用。

## 跑

```bash
pip install -e examples/12-plugin/

# 先确认类型被发现了 —— 这一步比运行更重要
nat info components -t function | grep word_count

nat run --config_file examples/12-plugin/config.yml \
  --input "统计这段话的词频：agent toolkit 让 agent 接入工具变得简单"
```

## 三段式的每一段在干什么

| 段 | 代码 | 要点 |
|---|---|---|
| 配置类 | `class WordCountConfig(FunctionBaseConfig, name="word_count")` | 没有默认值的字段就是必填项；`name` 必须与 YAML 的 `_type` 完全一致 |
| 构建函数 | `async def build_...(config, builder)` | **生成器前面的代码只跑一次**（建连接、加载模型就在这里） |
| 注册 | `@register_function(config_type=WordCountConfig)` | 装饰器一加载，类型就注册完了 |

## 最容易错的三处

1. **`name` 拼错**。`name="word_count"` 与 `_type: word_count` 必须逐字符一致。不一致的表现是"`_type` 找不到类型"，而不是导入错误。
2. **函数注解写宽了**。`text: str -> Dict[str, int]` 会被推导成工具 schema。写成 `-> dict` 或 `-> Any`，模型看到的参数说明就是空的，调用准确率会掉。
3. **entry point 的 group 名**。`pyproject.toml` 里那个 `nat.plugins` 是我按常见写法填的，**请以你装的那个版本的官方插件为准**：去看 `nvidia-nat-langchain` 的 `entry_points.txt`。group 写错的表现是"包装了但类型不存在"。

## 一个更稳的替代路径

不想折腾打包，可以直接在 Python 里 import 你的模块再跑：

```python
import nat_wordcount.wordcount  # 注册即完成
from nat.cli.main import cli
```

只要模块被 import 过，注册就生效。entry point 的作用是"自动 import"，仅此而已。

## 为什么值得自己写一个

内置工具永远不够用。真正的价值在于：**你的业务能力一旦写成 NAT 函数，就自动获得了 MCP 发布、A2A 委派、评测、profiler 追踪**——不用为每个能力单独做一遍服务化。
