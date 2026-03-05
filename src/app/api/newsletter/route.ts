import { NextResponse } from "next/server";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z.string().email(),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid email payload.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  // TODO: Connect to email platform (Mailchimp/ConvertKit/Klaviyo/etc.).
  // TODO: Persist marketing consent details according to your local regulations.

  return NextResponse.json(
    {
      ok: true,
      message: "Newsletter stub accepted.",
      receivedAt: new Date().toISOString(),
    },
    { status: 202 }
  );
}
