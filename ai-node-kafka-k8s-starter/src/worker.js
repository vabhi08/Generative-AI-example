import { makeKafka, ensureTopics } from "./kafka";
import { createProvider } from "./ai/provider";
import { processTicket } from "./processor";
import { healthApp } from "./health";
import { backoffMs, sleep, log, onShutdown } from "./util";

export async function startWorker(cfg, state) {
  const provider = createProvider(cfg);
  const kafka = makeKafka(cfg);
  await ensureTopics(kafka, cfg, [cfg.inTopic, cfg.outTopic, cfg.dlqTopic]);

  const producer = kafka.producer({ idempotent: true, maxInFlightRequests: 1 });

  const consumer = kafka.consumer({ groupId: cfg.groupId });
  await producer.connect();
  await consumer.connect();
  await consumer.subscribe({ topic: cfg.inTopic, fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const key = message.key?.toString();
      const payload = message.value?.toString();
      const attempt = Number(message.headers?.attempt?.toString() ?? 0);
      try {
        const enriched = await processTicket(JSON.parse(payload), provider);
        await producer.send({
          topic: cfg.outTopic,
          message: [{ key, value: JSON.stringify(enriched) }],
        });
      } catch (err) {
        const next = attempt + 1;
        if (next < cfg.maxAttempts) {
          log("warn", "retrying ticket", {
            key,
            attempt: next,
            err: err.message,
          });
          await sleep(backoffMs(next));
          await producer.send({
            topic: cfg.intTopic,
            message: [
              { key, value: payload, headers: { attempt: String(next) } },
            ],
          });
        } else {
          (log("error", "sending ticket to DLQ", { key, err: err.message }),
            await producer.send({
              topic: cfg.dlqTopic,
              message: {
                key,
                value: payload,
                headers: {
                  attempt: String(attempt),
                  error: err.message.slice(0, 200),
                },
              },
            }));
        }
      }
    },
  });

  const server = healthApp(state).listen(cfg.port, () => {
    state.ready = true;
    log("info", "worker consuming", {
      topic: cfg.inTopic,
      group: cfg.groupId,
      provider: provider.name,
    });
  });

  onShutdown(async () => {
    state.ready = false;
    await consumer.disconnect();
    await producer.disconnect();
    await new Promise((resolve) => server.close(resolve));
  });
}
