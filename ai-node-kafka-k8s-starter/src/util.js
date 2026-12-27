export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

//full jitter, exponential backoff

export const backoffMs = (attempts, base = 500, cap = 10_000) =>
  Math.random() * Math.min(cap, base * 2 ** attempts);

export const log = (level, msg, extra = {}) =>
  console.log(
    JSON.stringify({ time: new Date().toISOString(), level, msg, ...extra }),
  );

export function onShutdown(fn) {
  let started = false;
  const handler = async (signal) => {
    if (started) return;
    started = true;
    log("info", "shutting down", { signal });
    try {
      await fn();
    } catch (err) {
      log("error", "error during shutdown", { err: err.message });
    } finally {
      process.exit(0);
    }
  };
  process.once("SIGTERM", handler);
  process.once("SIGINT", handler);
}
