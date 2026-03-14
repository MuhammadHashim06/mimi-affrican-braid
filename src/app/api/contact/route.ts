import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactEmailTemplate } from "../../lib/email-templates";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, message } = body;

    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const html = contactEmailTemplate({ firstName, lastName, email, message });
    const to = process.env.CONTACT_RECEIVER_EMAIL || "owner@mimibraiding.com";
    const subject = `New Contact Inquiry from ${firstName} ${lastName}`;

    console.log(`Attempting to send contact email to ${to}...`);

    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || '"Mimi African Hair Braiding" <no-reply@mimibraiding.com>',
      to,
      subject,
      html,
    });

    console.log("Contact message sent: %s", info.messageId);
    return NextResponse.json({ success: true }, { status: 200 });

  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
