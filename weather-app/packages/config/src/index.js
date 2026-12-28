// TODO: load and validate process.env with a zod schema; fail fast on missing values.
export function loadConfig(env = process.env) {
  return { nodeEnv: env.NODE_ENV ?? 'development', logLevel: env.LOG_LEVEL ?? 'info' };
}
