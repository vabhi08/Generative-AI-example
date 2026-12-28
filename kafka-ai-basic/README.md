# Kafka + AI basics (Node.js)

A small, complete pipeline: **producer → Kafka → consumer → AI analysis → Kafka → downstream**,
with retries, a dead-letter topic, a token budget, prompt versioning and evals.
Small enough to read in one sitting, and every piece is something an 8-year developer should be able to explain.

```
producer ──▶ reviews.raw ──▶ consumer (AI analyse) ──▶ reviews.analyzed
                                  │
                                  └──(after N failures)──▶ reviews.dlq
```

## Run it
```bash
npm install
npm test                       # unit tests: no Kafka, no API key needed
docker compose up -d           # Kafka on localhost:9092
npm run consume                # terminal 1: start the analyser
npm run produce                # terminal 2: send three sample reviews
```
Read the results:
```bash
docker compose exec kafka /opt/kafka/bin/kafka-console-consumer.sh \
  --bootstrap-server localhost:9092 --topic reviews.analyzed --from-beginning
```
Run the evals (quality gate for prompt changes):
```bash
npm run evals
```
Use a real model: `ANTHROPIC_API_KEY=... npm run consume`. Without a key the free mock runs.

## Files, in the order to read them
| File | What it teaches |
|---|---|
| `src/producer.js` | Keys for ordering, idempotent producer, topic creation |
| `src/consumer.js` | Consumer groups, at-least-once delivery, retry through a topic, DLQ, graceful shutdown |
| `src/ai.js` | Provider interface, validating LLM output as untrusted input, token budget guard |
| `src/prompts.js` | Versioned prompts, and why a shipped version is never edited |
| `src/retry.js` | Full-jitter backoff as a pure function you can test |
| `src/evals.js` | Fixed test cases for prompts, with a pass threshold that fails CI |
| `test/` | Unit tests for every pure piece |

## Skills this project exercises (interview checklist)
- **Kafka:** keys and partition ordering, consumer groups, offsets and commit semantics, idempotent producers, DLQ design.
- **Reliability:** retries with jitter, when *not* to retry, at-least-once and the need for idempotent consumers.
- **Generative AI:** structured output with schema validation, treating model output and user text as untrusted (prompt injection), prompt versioning, cost control via token budgets.
- **Evaluation:** a fixed case set, a score and a threshold, run before shipping a prompt change.
- **Testing:** pure functions separated from I/O, so most logic is tested without infrastructure.

## Exercises
1. Break it: make `MockProvider` throw for the word "crash" and watch retries then the DLQ fill up.
2. Add a `reviews.dlq` replay script that moves messages back to `reviews.raw`.
3. Add a second prompt `review-analysis@2`, run the evals on both, and pick the better one with numbers.
4. Stream the LLM output token by token to the consumer's logs (Anthropic SDK `messages.stream`).
5. Make the consumer idempotent: skip a review id already seen, stored in a Redis SET with a TTL.
