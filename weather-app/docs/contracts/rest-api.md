# Internal REST contracts (services)

| Method | Path | Service | Notes |
|---|---|---|---|
| GET | /v1/weather/current?locationId= | weather-service | Cache-first, Mongo snapshot, provider fallback |
| GET | /v1/weather/forecast?locationId=&days= | weather-service | Cache TTL 30 min |
| GET | /v1/locations/search?q= | location-service | Geocoding, rate limited |
| POST | /v1/locations | location-service | Idempotency-Key header required |
| POST | /v1/ai/summaries | ai-service | Body: { locationId, audience, promptVersion? } |
| POST | /v1/ai/assistant | ai-service | Guardrails applied before and after the model |
| GET | /healthz, /readyz | all | Liveness and readiness |

Errors use RFC 9457 problem+json: `{ type, title, status, detail, requestId }`.
