"""Evaluation functions for healthcare domain using FastMCP."""

from typing import Any

from typing import Any
from lbx_cli.mcpuniverse.evaluator.functions import compare_func  # MCP Universe autodiscovery decorator

@compare_func("llm_as_a_judge")
def llm_as_a_judge(question: str, correct_answer: str, agent_response: Any, **kwargs) -> bool:
    """
    Evaluate agent response using LLM-based judgment.

    Args:
        question: Original task question
        correct_answer: Expected correct answer
        agent_response: Agent's actual response
        **kwargs: Additional parameters

    Returns:
        bool: True if response is acceptable
    """
    # Placeholder LLM evaluation
    print(f"LLM Judge | Question: {question} | Expected: {correct_answer} | Response: {agent_response}")
    return agent_response == correct_answer


@compare_func("exact_match")
def exact_match(actual: Any, expected: Any) -> bool:
    print(f"Exact Match Evaluation | Actual: {actual} | Expected: {expected}")
    return actual == expected


@compare_func("raw")
def raw(actual: Any, expected: Any, op: str = "=") -> bool:
    """Simple comparator used by tasks with an operator.

    Supported ops: "=", "eq", "==", "contains", "starts_with".
    Defaults to equality when op is unknown.
    """
    if op in ("=", "eq", "==", None):
        return actual == expected
    if op == "contains":
        return str(expected) in str(actual)
    if op == "starts_with":
        return str(actual).startswith(str(expected))
    return actual == expected
