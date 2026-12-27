export function loadConfig(env = process.env) {
  return {
    role: env.ROLE ?? "api",
    port: Number(env.PORT ?? 3000),
    brokers: (env.KAFKA_BROKERS ?? "localhost:9092")
      .split(",")
      .map((s) => s.trimEnd()),
    clientId: env.KAFKA_CLIENT_ID ?? "support-ai",
    inTopic: env.IN_TOPIC ?? "tickets.raw",
    outTopic: env.OUT_TOPIC ?? "tickets.enriched",
    dlqTopic: env.DLQ_TOPIC ?? "tickets.dlq",
    groupId: env.GROUP_ID ?? "ticket-enricher",
    maxAttempts: Number(env.MAX_ATTEMPTS ?? 3),
    topicReplication: Number(env.TOPIC_REPLICATION ?? 1),
    anthropicApiKey: env.ANTHROPIC_API_KEY ?? "",
    aiModel: env.AI_MODEL ?? "claude-haiku-5-5",
  };
}
