# ADR 0003: Guardrails and evals for generative features
Status: Proposed
Context: Summaries and advice must be grounded in fetched weather data, not invented.
Decision: Versioned prompt templates, inject only fetched data as context, validate output schema, block safety-sensitive advice (severe weather decisions defer to official alerts), log prompt version and token use, run a fixed eval set in CI.
Consequences: Extra latency and test maintenance. Enables safe iteration on prompts.
