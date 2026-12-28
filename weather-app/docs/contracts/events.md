# Kafka events

| Topic | Key | Producer | Consumers | Semantics |
|---|---|---|---|---|
| weather.observations.v1 | locationId | weather-service (poller) | ingest-worker | At least once; consumers dedupe by (locationId, observedAt) |
| weather.alerts.v1 | userId | ingest-worker | notification-service | At least once; idempotent send via alert id |
| ai.requests.v1 | userId | gateway | ai-service | Optional async generation for long answers |
| weather.observations.dlq.v1 | locationId | ingest-worker | operators | Manual replay tool |

Every event carries `schemaVersion`. Breaking changes create a new topic version (v2), never an in-place edit.
