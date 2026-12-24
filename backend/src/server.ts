import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import { config } from "./config.js";
import { contactRouter } from "./contact.js";

const app = express();

app.set("trust proxy", config.trustProxy);
app.use(cors({ origin: config.corsOrigins }));
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});
app.use("/api/contact", contactRouter);

const handleError: ErrorRequestHandler = (err, _req, res, _next) => {
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: "Something went wrong." });
};
app.use(handleError);

app.listen(config.port, (error) => {
  if (error) throw error;
  console.log(`API listening on http://localhost:${config.port}`);
  if (!config.mail) console.log(`Email is not configured; messages are saved to ${config.dataFile} only.`);
});
