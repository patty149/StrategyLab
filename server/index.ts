import 'dotenv/config';
import cors from "cors";
import express from "express";
import { evaluateHandler } from "./evaluate.js";

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors({ origin: "http://localhost:5173", credentials: false }));
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, ts: Date.now() });
});

// Core evaluation endpoint
app.post("/api/evaluate", evaluateHandler);

app.listen(PORT, () => {
  console.log(`StrategyLab API server running on http://localhost:${PORT}`);
});
