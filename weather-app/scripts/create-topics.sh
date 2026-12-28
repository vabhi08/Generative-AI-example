#!/usr/bin/env bash
# Reads infra/kafka/topics.yaml and creates missing topics. Requires yq and the Kafka CLI.
set -euo pipefail
BROKER="${KAFKA_BROKERS:-localhost:9092}"
KAFKA_BIN="${KAFKA_BIN:-/opt/kafka/bin}"
yq -r '.topics[] | [.name, .partitions, .replication, .retentionMs] | @tsv' infra/kafka/topics.yaml |
while IFS=$'\t' read -r name parts repl ret; do
  "$KAFKA_BIN/kafka-topics.sh" --bootstrap-server "$BROKER" --create --if-not-exists \
    --topic "$name" --partitions "$parts" --replication-factor "$repl" \
    --config retention.ms="$ret"
done
