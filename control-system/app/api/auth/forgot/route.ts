import type { NextApiRequest, NextApiResponse } from "next";
import crypto from "crypto";
import { prisma } from "../../../lib/prisma";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email } = req.body;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  const resetToken = crypto.randomUUID();

  await prisma.token.create({
    data: {
      userId: user.id,
      token: resetToken,
      type: "reset",
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    },
  });

  const url = `http://localhost:3000/reset-password?token=${resetToken}`;

  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: email,
    subject: "Reset Password",
    html: `<a href="${url}">Reset Password</a>`,
  });

  return res.status(200).json({
    message: "Reset email sent",
  });
}