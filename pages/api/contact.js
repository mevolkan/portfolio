import nodemailer from "nodemailer";
import data from "../../data/portfolio.json";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_SUBMIT_TIME = 3000;
const rateStore = new Map();

function getIp(req) {
  return (
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.socket?.remoteAddress ||
    "unknown"
  );
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateStore.get(ip) || { count: 0, first: now };
  const window = 10 * 60 * 1000;

  if (now - entry.first > window) {
    entry.count = 0;
    entry.first = now;
  }
  entry.count += 1;

  if (entry.count > 5) return true;

  rateStore.set(ip, entry);
  return false;
}

function getTransporter() {
  const port = Number(process.env.SMTP_PORT) || 465;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER
      ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        }
      : undefined,
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, subject, message, website, _t } = req.body || {};

  // Honeypot: real users never see this field.
  if (website && website.length > 0) {
    return res.status(200).json({ ok: true });
  }

  // Timing trap: bots submit instantly.
  if (!_t || Date.now() - Number(_t) < MIN_SUBMIT_TIME) {
    return res.status(200).json({ ok: true });
  }

  if (isRateLimited(getIp(req))) {
    return res.status(429).json({ error: "Too many submissions. Please try again later." });
  }

  const cleanName = (name || "").trim();
  const cleanEmail = (email || "").trim().toLowerCase();
  const cleanSubject = (subject || "").trim();
  const cleanMessage = (message || "").trim();

  if (!cleanName || cleanName.length > 100) {
    return res.status(400).json({ error: "Please provide your name." });
  }
  if (!EMAIL_RE.test(cleanEmail)) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }
  if (!cleanMessage || cleanMessage.length < 10 || cleanMessage.length > 5000) {
    return res.status(400).json({ error: "Please provide a message (at least 10 characters)." });
  }
  if (cleanSubject && cleanSubject.length > 200) {
    return res.status(400).json({ error: "Subject is too long." });
  }

  if (!process.env.SMTP_HOST) {
    console.error("SMTP_HOST is not configured.");
    return res.status(500).json({ error: "Server is not configured to send mail yet." });
  }

  const to = process.env.SMTP_TO || data.email || "nzaro19@gmail.com";
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  const subjectLine = cleanSubject || `New message from ${cleanName} via portfolio`;

  try {
    const transporter = getTransporter();
    await transporter.sendMail({
      from,
      to,
      replyTo: cleanEmail,
      subject: subjectLine,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact handler error:", err);
    return res.status(502).json({ error: "Failed to send the email. Please try again." });
  }
}