import type { NextApiRequest, NextApiResponse } from "next";
import bcrypt from "bcryptjs";
import { prisma } from "../../../lib/prisma";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { token, newPassword } = req.body;

  if (!token || !newPassword) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const record = await prisma.token.findFirst({
    where: {
      token,
      type: "reset",
    },
  });

  // ❗ IMPORTANT: also check expiry
  if (!record || record.expiresAt < new Date()) {
    return res.status(400).json({ error: "Invalid or expired token" });
  }

  const hashed = await bcrypt.hash(newPassword, 10);

  await prisma.user.update({
    where: { id: record.userId },
    data: { password: hashed },
  });

  // 🔥 VERY IMPORTANT: invalidate token after use
  await prisma.token.delete({
    where: { id: record.id },
  });

  return res.status(200).json({ message: "Password updated" });
}