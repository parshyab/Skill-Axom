import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(120),
  whatsapp: z.string().min(8).max(20),
  email: z.union([z.string().email(), z.literal("")]).optional(),
  interest: z.string().min(2).max(80),
  website: z.string().optional(),
  locale: z.enum(["en", "as"]),
});

const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 60_000;
const MAX_HITS = 8;
const WEBHOOK_TIMEOUT_MS = 12_000;

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_HITS) return false;
  entry.count += 1;
  return true;
}

function leadPayload(data: z.infer<typeof schema>) {
  const { website: _honeypot, ...rest } = data;
  return {
    ...rest,
    email: rest.email ?? "",
    source: "skillaxom.in",
    submittedAt: new Date().toISOString(),
  };
}

async function forwardToWebhook(webhook: string, payload: Record<string, string>) {
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
  });
  if (!res.ok) {
    const snippet = await res.text().catch(() => "");
    throw new Error(`Webhook HTTP ${res.status}: ${snippet.slice(0, 200)}`);
  }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL?.trim();
  const payload = leadPayload(parsed.data);

  if (!webhook) {
    console.warn("[api/lead] LEAD_WEBHOOK_URL is not set; lead accepted but not forwarded", {
      interest: payload.interest,
      locale: payload.locale,
    });
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    await forwardToWebhook(webhook, payload);
    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[api/lead] Webhook forward failed:", message, {
      interest: payload.interest,
      locale: payload.locale,
    });
    return NextResponse.json(
      { error: "Could not save your details. Please try again in a moment." },
      { status: 502 },
    );
  }
}