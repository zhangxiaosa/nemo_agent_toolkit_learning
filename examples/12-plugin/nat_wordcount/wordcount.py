"""一个最小的自定义函数插件：统计词频。

结构就是 NAT 的标准三段式：
  1. 配置类（Pydantic）—— 决定 YAML 里能写哪些字段
  2. 构建函数（async generator）—— 做一次性初始化，yield 出可调用对象
  3. 注册装饰器 —— 把"实现"与 YAML 里的 _type 名绑定
"""

import re
from typing import Dict

from pydantic import Field

from nat.builder.builder import Builder
from nat.builder.function_info import FunctionInfo
from nat.cli.register_workflow import register_function
from nat.data_models.function import FunctionBaseConfig


class WordCountConfig(FunctionBaseConfig, name="word_count"):
    """name="word_count" 就是 YAML 里 _type: word_count 的那个字符串，两者必须一致。"""

    min_length: int = Field(
        default=2,
        description="只统计长度不小于该值的词，用于过滤 a / an / to 这类噪声词。",
    )
    top_k: int = Field(
        default=10,
        description="最多返回多少个高频词。",
    )


@register_function(config_type=WordCountConfig)
async def build_word_count(config: WordCountConfig, _builder: Builder):
    # 生成器前面的代码是【构建期】执行一次，不是每次调用都跑。
    # 真实场景里这里建数据库连接、加载模型、开客户端。
    stop_words = {"the", "a", "an", "to", "of", "in", "is", "and"}

    # 函数签名（含类型注解）会被自动推导成工具的输入/输出 schema，
    # 也就是模型看到的那个函数定义。所以注解要写全，别用 Any。
    async def word_count(text: str) -> Dict[str, int]:
        tokens = re.findall(r"\w+", text.lower())
        counts: Dict[str, int] = {}
        for t in tokens:
            if len(t) < config.min_length or t in stop_words:
                continue
            counts[t] = counts.get(t, 0) + 1

        ranked = sorted(counts.items(), key=lambda kv: kv[1], reverse=True)
        return dict(ranked[: config.top_k])

    # description 是给模型看的路由信息，不是注释。写清楚"什么时候该用"。
    yield FunctionInfo.from_fn(
        word_count,
        description=(
            "统计一段文本里的高频词并返回词频字典。"
            "适用于文本分析、关键词提取；不要用于翻译或摘要。"
        ),
    )
