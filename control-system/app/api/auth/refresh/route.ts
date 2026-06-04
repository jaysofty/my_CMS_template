import type { NextApiRequest, NextApiResponse } from "next";
import jwt from "jsonwebtoken";
import { prisma } from "../../../lib/prisma";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { refreshToken } = req.body;

  const saved = await prisma.token.findFirst({
    where: {
      token: refreshToken,
      type: "refresh",
    },
  });

  if (!saved) {
    return res.status(401).json({ error: "Invalid token" });
  }

  const JWT_SECRET = process.env.JWT_SECRET;

  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
  }

  const accessToken = jwt.sign(
    { userId: saved.userId },
    JWT_SECRET,
    { expiresIn: "15m" }
  );

  return res.status(200).json({ accessToken });
}