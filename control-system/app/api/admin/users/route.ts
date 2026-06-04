
import { prisma } from "@/app/lib/prisma";
import crypto from "crypto";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  const { name, email } = await req.json();

  // 1. Create user
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: "TEMP", // required for now
      status: "PENDING",
      verified: false,
    },
  });

  // 2. Create invite token
  const token = crypto.randomUUID();

  await prisma.token.create({
    data: {
      userId: user.id,
      token,
      type: "invite",
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  });

  // 3. Build invite link
  const inviteUrl = `http://localhost:3000/set-password?token=${token}`;

  // 4. SEND EMAIL (THIS is where your code goes)
await resend.emails.send({
  from: "onboarding@resend.dev",
  to: email,
  subject: "You're invited to join the platform",
  html: `
    <h2>Welcome!</h2>
    <p>You have been invited to join the system.</p>

    <a href="${inviteUrl}"
       style="padding:10px 16px;background:#4f46e5;color:white;text-decoration:none;border-radius:6px;">
       Set your password
    </a>
  `,
});

  return Response.json({
    message: "User created and invite sent",
  });
}