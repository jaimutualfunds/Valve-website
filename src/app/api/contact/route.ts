import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import nodemailer from "nodemailer";

interface ContactPayload {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  industry?: string;
  requirement?: string;
  description?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;

    const fullName = (body.fullName || "").trim();
    const companyName = (body.companyName || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const industry = (body.industry || "").trim();
    const requirement = (body.requirement || "").trim();
    const description = (body.description || "").trim();

    if (
      !fullName ||
      !companyName ||
      !EMAIL_RE.test(email) ||
      !phone ||
      !industry ||
      !requirement ||
      description.length < 5
    ) {
      return NextResponse.json(
        {
          error:
            "Please complete all required fields with a valid work email and project description.",
        },
        { status: 400 }
      );
    }

    const referenceId = `FLM-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const timestamp = new Date().toISOString();

    const record = {
      referenceId,
      timestamp,
      fullName,
      companyName,
      email,
      phone,
      industry,
      requirement,
      description,
      emailDispatched: false,
    };

    // Real SMTP email dispatch when environment credentials are configured
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const toEmail = process.env.CONTACT_RECIPIENT || "inquiry@flomech.net";

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: `"Flomech Web Desk" <${smtpUser}>`,
        to: toEmail,
        replyTo: email,
        subject: `[${referenceId}] New Engineering Enquiry: ${requirement} (${companyName})`,
        text: [
          `Reference ID: ${referenceId}`,
          `Submitted: ${timestamp}`,
          `Name: ${fullName}`,
          `Company: ${companyName}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          `Industry: ${industry}`,
          `Requirement: ${requirement}`,
          `Project Description:\n${description}`,
        ].join("\n\n"),
      });
      record.emailDispatched = true;
    }

    // Persist enquiry durably on server disk for engineering desk audit trail
    const dataDir = path.join(process.cwd(), "server-data");
    await fs.mkdir(dataDir, { recursive: true });
    const logFile = path.join(dataDir, "enquiries.json");

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(logFile, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    existing.push(record);
    await fs.writeFile(logFile, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json({
      ok: true,
      referenceId,
      emailDispatched: record.emailDispatched,
      message: record.emailDispatched
        ? "Your technical enquiry has been emailed to Flomech's engineering desk and logged for priority follow-up."
        : "Your technical enquiry has been recorded by the Flomech enquiry desk. Our engineers will follow up via inquiry@flomech.net or +91 98422 55351.",
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Server error processing enquiry. Please email inquiry@flomech.net directly." },
      { status: 500 }
    );
  }
}
