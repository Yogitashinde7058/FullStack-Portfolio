import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import { Resend } from "resend";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

console.log("API key loaded:", !!process.env.RESEND_API_KEY);

console.log("API key loaded:", !!process.env.RESEND_API_KEY);

const app = express();
const port = process.env.PORT || 5000;

const resend = new Resend(process.env.RESEND_API_KEY);

app.set("trust proxy", 1);

app.use(cors({
  origin: (process.env.FRONTEND_URL || "http://localhost:5173")
    .split(",")
    .map(url => url.trim())
}));

app.use(express.json({ limit: "20kb" }));

app.use("/api/contact", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5
}));

app.get("/", (req, res) => {
  res.json({ message: "Portfolio API is running" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};

  if (![name, email, message].every(
    value => typeof value === "string" && value.trim()
  )) {
    return res.status(400).json({
      message: "Please complete all fields."
    });
  }

  if (
    name.trim().length > 80 ||
    message.trim().length < 10 ||
    message.length > 3000 ||
    !/^\S+@\S+\.\S+$/.test(email.trim())
  ) {
    return res.status(400).json({
      message: "Please check your details and try again."
    });
  }

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO) {
    return res.status(503).json({
      message: "Email service is not configured yet."
    });
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO],
      replyTo: email.trim(),
      subject: `Portfolio message from ${name.trim()}`,
      text: `Name: ${name.trim()}
Email: ${email.trim()}
Message: ${message.trim()}`
    });

    if (error) {
      console.error("Resend error:", error);
      return res.status(502).json({
        message: "Email could not be sent."
      });
    }

    console.log("Email sent:", data?.id);

    return res.json({
      message: "Message sent successfully."
    });

  } catch (error) {
    console.error("Resend error:", error);
    return res.status(500).json({
      message: "Message could not be sent."
    });
  }
});

app.listen(port, () => {
  console.log(`API running on ${port}`);
});