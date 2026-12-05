"""一个已有的 LangGraph 图，作为"存量资产"的代表。

要点：这个文件完全不认识 NAT。
它就是一个普通的 StateGraph —— 这正是在 demo 里想说明的事：
langgraph_wrapper 的价值在于"不改存量代码"。
"""

from typing import Annotated, TypedDict

from langchain_core.messages import AnyMessage, HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages


class State(TypedDict):
    messages: Annotated[list[AnyMessage], add_messages]


def build_graph() -> StateGraph:
    # 用兼容 OpenAI 协议的端点即可，不一定是 OpenAI 官方
    llm = ChatOpenAI(
        model="gpt-4o-mini",
        base_url="https://api.openai.com/v1",
        api_key=None,  # 从环境变量 OPENAI_API_KEY 读
    )

    def draft(state: State) -> State:
        sys = SystemMessage(content="你是简洁的技术编辑。先写出要点，控制在 5 行内。")
        return {"messages": [llm.invoke([sys, *state["messages"]])]}

    def polish(state: State) -> State:
        sys = SystemMessage(content="把上一条改写成可直接发送的中文邮件正文，保留全部事实。")
        return {"messages": [llm.invoke([sys, *state["messages"]])]}

    g = StateGraph(State)
    g.add_node("draft", draft)
    g.add_node("polish", polish)
    g.add_edge(START, "draft")
    g.add_edge("draft", "polish")
    g.add_edge("polish", END)
    return g.compile()
