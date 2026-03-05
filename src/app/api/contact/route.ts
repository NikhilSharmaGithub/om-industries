import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  projectType: z.enum(["new-home", "renovation", "kitchen-bathroom", "other"]),
  budget: z.string().min(2),
  message: z.string().min(20),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid payload.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  // TODO: Connect this endpoint to a real destination (CRM, email provider, or database).
  // TODO: Add spam prevention (honeypot or CAPTCHA) and rate limiting middleware.
  // TODO: Emit analytics conversion events once backend integration is in place.

  return NextResponse.json(
    {
      ok: true,
      message: "Stub accepted. Backend integration pending.",
      receivedAt: new Date().toISOString(),
    },
    { status: 202 }
  );
}
