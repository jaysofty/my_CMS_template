import type { NextApiRequest, NextApiResponse } from "next";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { prisma } from "../../../lib/prisma";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Missing fields" });
  }

  // 🔐 hash password
  const hashed = await bcrypt.hash(password, 10);

  // 👤 create user
  const user = await prisma.user.create({
    data: { email, password: hashed },
  });

  // 🎟 create verify token
  const verifyToken = crypto.randomUUID();

  await prisma.token.create({
    data: {
      userId: user.id,
      token: verifyToken,
      type: "verify",
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  });

  // 🔗 verification link
  const url = `http://localhost:3000/api/auth/verify?token=${verifyToken}`;

  // 📧 send email
  await resend.emails.send({
    from: "onboarding@resend.dev", // change in production
    to: email,
    subject: "Verify your account",
    html: `<a href="${url}">Verify your account</a>`,
  });

  return res.status(200).json({
    message: "Signup successful. Check your email.",
  });
}