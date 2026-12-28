# Weather App (location-aware, AI-assisted)

Full-stack reference app: React web client, Node.js microservices, GraphQL gateway plus REST services,
Kafka event streaming, MongoDB, Docker and Kubernetes.

## Architecture
```
 Browser (React + Vite)
      │  GraphQL (queries, mutations)            REST (health, webhooks, bulk export)
      ▼                                          ▼
 gateway (Apollo GraphQL, BFF) ──────────►  weather-service   location-service   ai-service
      │                                       │  ▲                 │                  │
      │                                       │  │ Kafka            │ Mongo            │ LLM API
      │                                       ▼  │                  ▼                  ▼
      │                               ingest-worker ─────► notification-service      (prompts, guardrails)
      ▼
  MongoDB (locations, weather_snapshots, ai_conversations, alerts)
```

## Repo layout
| Path | Purpose |
|---|---|
| `services/gateway` | GraphQL API for the web client, auth, rate limits, composition |
| `services/weather-service` | REST: current weather, forecasts, provider adapter, caching |
| `services/location-service` | REST: geocoding, reverse geocoding, saved locations |
| `services/ai-service` | Generative features: weather summaries, outfit/activity advice, prompt registry, guardrails, evals |
| `services/ingest-worker` | Kafka consumer: stores observations, detects alert conditions |
| `services/notification-service` | Kafka consumer: sends alerts (email/push/webhook) |
| `web` | React app: location picker, weather dashboard, AI assistant panel |
| `packages/contracts` | Shared zod schemas and TypeScript types (one source of truth) |
| `packages/config` | Typed env config loader |
| `packages/logger` | Structured JSON logger with request ID propagation |
| `infra/docker` | Shared Dockerfile pattern and image notes |
| `infra/kafka` | Topic definitions and event JSON schemas |
| `infra/mongo` | Index and TTL initialisation scripts |
| `infra/k8s` | Kustomize base plus dev and prod overlays |
| `infra/terraform` | Cloud provisioning placeholder (EKS, MSK or self-managed Kafka, DocumentDB or Atlas) |
| `docs` | Architecture notes, API and event contracts, ADRs |
| `tests` | Playwright E2E and k6 load tests |

## Local development
```bash
cp .env.example .env          # fill in secrets; leave LLM key empty to use the mock provider
make up                       # docker compose: kafka, mongo, all services, web
make logs
make test
```

## Build order (suggested)
1. `packages/contracts` and `packages/config`: lock the shapes first.
2. `weather-service` with one provider adapter and Mongo cache.
3. `location-service` with geocoding.
4. `gateway` GraphQL schema for weather and locations.
5. `web` dashboard with location search.
6. Kafka: `ingest-worker` consuming observations, then `notification-service` for alerts.
7. `ai-service`: prompt registry, summary endpoint, guardrails, eval harness.
8. Kubernetes overlays, then CI/CD, then observability.

See `docs/` for contracts and decisions.
