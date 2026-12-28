# Architecture notes

## Request paths
1. **Read path:** web → gateway (GraphQL) → weather-service → Mongo snapshot (fresh) or provider (stale).
2. **Ingest path:** weather-service polls provider → Kafka `weather.observations.v1` → ingest-worker writes snapshots and evaluates alert rules → `weather.alerts.v1` → notification-service.
3. **AI path:** gateway → ai-service → prompt registry (versioned templates) → guardrails → LLM provider → guardrails → response with `promptVersion` and disclaimer.

## Key decisions to make and record in docs/adr
- Provider choice and quota strategy (cache TTLs, poll intervals per location).
- Where the AI prompts live (code, DB, or a registry) and how versions roll out.
- Auth: OIDC provider (Auth0, Cognito, Keycloak) and where tokens are verified (gateway only).
- Multi-region: start with one region; plan for Mongo replica sets.

## Non-functional targets (fill in)
- p95 read latency for cached current weather: < 150 ms
- Availability for read path: 99.9%
- AI summary cost per user per day: capped by AI_DAILY_TOKEN_BUDGET
