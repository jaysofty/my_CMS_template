import { Resend } from "resend";
import crypto from "crypto";
import { prisma } from "@/app/lib/prisma";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  const { email } = await req.json();

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 });
  }

  const token = crypto.randomUUID();

  await prisma.token.create({
    data: {
      userId: user.id,
      token,
      type: "invite",
      expiresAt: new Date(Date.now() + 86400000),
    },
  });

  const url = `http://localhost:3000/set-password?token=${token}`;

  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: email,
    subject: "Your invite link",
    html: `
      <p>You have been invited again</p>
      <a href="${url}">Set your password</a>
    `,
  });

  return Response.json({ message: "Invite sent" });
}