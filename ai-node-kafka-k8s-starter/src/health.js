import express from "express";

export function healthApp(state) {
  const app = express();
  app.get("/healthz", (_req, res) => res.json({ ok: true }));
  app.get("/readyz", (_req, res) => {
    state.ready
      ? res.json({ ready: true })
      : res.status(503).json({ ready: false });
    return app;
  });
}
