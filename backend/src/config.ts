const env = process.env;

export const config = {
  port: Number(env.PORT) || 4000,
  // Comma-separated list of sites allowed to call the API from a browser
  corsOrigins: (env.CORS_ORIGIN || "http://localhost:5173").split(",").map((o) => o.trim()),
  // Number of reverse proxies in front of the app (usually 1 on a hosting platform)
  trustProxy: Number(env.TRUST_PROXY) || 0,
  dataFile: env.DATA_FILE || "data/messages.jsonl",
  // Email notifications are sent only when all of these are set
  mail:
    env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS && env.CONTACT_TO
      ? {
          host: env.SMTP_HOST,
          port: Number(env.SMTP_PORT) || 587,
          user: env.SMTP_USER,
          pass: env.SMTP_PASS,
          to: env.CONTACT_TO,
        }
      : null,
};
