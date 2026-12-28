// Run once per environment: mongosh "$MONGO_URL" infra/mongo/init-indexes.js
// Designed around the query patterns in docs/contracts/api.md. Adjust after profiling.
db = db.getSiblingDB('weather');

db.locations.createIndex({ userId: 1, createdAt: -1 });
db.locations.createIndex({ 'geo': '2dsphere' });

// Snapshots expire automatically (TTL) so the cache does not grow forever.
db.weather_snapshots.createIndex({ locationId: 1, observedAt: -1 });
db.weather_snapshots.createIndex({ observedAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 14 });

db.alerts.createIndex({ userId: 1, status: 1, createdAt: -1 });
db.ai_conversations.createIndex({ userId: 1, updatedAt: -1 });
