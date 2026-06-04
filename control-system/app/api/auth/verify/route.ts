import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../lib/prisma";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    return res.status(405).send("Method not allowed");
  }

  const { token } = req.query;

  // query params can be string | string[]
  if (!token || Array.isArray(token)) {
    return res.status(400).send("Invalid token");
  }

  const record = await prisma.token.findFirst({
    where: {
      token,
      type: "verify",
    },
  });

  // 🔥 also check expiry
  if (!record || record.expiresAt < new Date()) {
    return res.status(400).send("Invalid or expired token");
  }

  await prisma.user.update({
    where: { id: record.userId },
    data: { verified: true },
  });

  // 🔥 delete token after use (VERY IMPORTANT)
  await prisma.token.delete({
    where: { id: record.id },
  });

  return res.status(200).send("Email verified ✅");
}