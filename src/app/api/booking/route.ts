import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { bookingEmailTemplate } from "../../lib/email-templates";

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
    const { service, date, time, name, phone } = body;

    if (!service || !date || !time || !name || !phone) {
      return NextResponse.json(
        { error: "All booking fields are required." },
        { status: 400 }
      );
    }

    const html = bookingEmailTemplate({ service, date, time, name, phone });
    const to = process.env.CONTACT_RECEIVER_EMAIL || "owner@mimibraiding.com";
    const subject = `New Booking Request: ${service} - ${name}`;

    console.log(`Attempting to send booking email to ${to}...`);

    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || '"Mimi African Hair Braiding" <no-reply@mimibraiding.com>',
      to,
      subject,
      html,
    });

    console.log("Booking message sent: %s", info.messageId);
    return NextResponse.json({ success: true }, { status: 200 });

  } catch (error) {
    console.error("Failed to send booking email:", error);
    return NextResponse.json(
      { error: "Failed to confirm booking. Please try again later." },
      { status: 500 }
    );
  }
}
