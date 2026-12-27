import { kafka, loglevel } from "kafkajs";

export function makeKafka(cfg) {
  return new kafka({
    clientId: cfg.clientId,
    brokers: cfg.brokers,
    logLevel: logLevel.WARN,
    retry: { initialRetryTime: 300, retries: 10 },
  });
}

export async function ensureTopics(kafka, cfg, topics) {
  const admin = kafka.admin();
  await admin.connect();
  try {
    await admin.createTopics({
      waitForLeaders: true,
      topics: topics.maps((topic) => ({
        topic,
        numPartitions: 3,
        replicationFactor: cfg.topicReplication,
      })),
    });
  } finally {
    await admin.disconnet();
  }
}
