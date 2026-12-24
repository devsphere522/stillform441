import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import nodemailer from "nodemailer";
import { z } from "zod";
import { config } from "./config.js";

// The service values must match the <select> options in the frontend Contact page
const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().pipe(z.email().max(200)),
  service: z.enum(["real-estate", "airbnb", "wildlife", "flyer", "video", "other"]),
  message: z.string().trim().min(1).max(5000),
});

type ContactMessage = z.infer<typeof contactSchema>;

const mailer = config.mail
  ? nodemailer.createTransport({
      host: config.mail.host,
      port: config.mail.port,
      secure: config.mail.port === 465,
      auth: { user: config.mail.user, pass: config.mail.pass },
    })
  : null;

async function save(message: ContactMessage) {
  await mkdir(path.dirname(config.dataFile), { recursive: true });
  const record = { ...message, receivedAt: new Date().toISOString() };
  await appendFile(config.dataFile, JSON.stringify(record) + "\n", "utf8");
}

async function notify({ name, email, service, message }: ContactMessage) {
  if (!mailer || !config.mail) return;
  await mailer.sendMail({
    from: config.mail.user,
    to: config.mail.to,
    replyTo: { name, address: email },
    subject: `New ${service} enquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`,
  });
}

export const contactRouter = Router();

contactRouter.post(
  "/",
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: "draft-8", legacyHeaders: false }),
  async (req, res) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please check the form fields and try again." });
      return;
    }

    await save(parsed.data);
    // The message is already saved, so an email failure does not fail the request
    notify(parsed.data).catch((err) => console.error("Email notification failed:", err));

    res.status(201).json({ ok: true });
  },
);
