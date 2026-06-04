import { prisma } from "@/app/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const { token, password } = await req.json();

  const record = await prisma.token.findFirst({
    where: { token, type: "invite" },
  });

  if (!record) {
    return Response.json({ error: "Invalid token" }, { status: 400 });
  }

  const hashed = await bcrypt.hash(password, 10);

  await prisma.user.update({
    where: { id: record.userId },
    data: {
      password: hashed,
      verified: true,
    },
  });

  await prisma.token.delete({
    where: { id: record.id },
  });

  return Response.json({ message: "Account activated" });
}