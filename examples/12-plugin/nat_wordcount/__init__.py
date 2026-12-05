"""让 nat_wordcount 成为一个可被 entry point 引用的包。"""

from . import wordcount  # noqa: F401  导入即完成注册
