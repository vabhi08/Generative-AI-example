# ADR 0002: Kafka for weather observations and alerts
Status: Proposed
Context: Polling providers and fan-out to alerts must survive restarts and bursts.
Decision: Kafka topics keyed by locationId (ordering per location). Consumers are idempotent.
Consequences: Operational cost. Requires schema discipline and DLQ replay tooling.
