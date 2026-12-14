import { NextRequest, NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestsByIp = new Map<string, { count: number; resetAt: number }>();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Please provide a valid email address." }, { status: 400 });
  }

  const email = typeof body === "object" && body !== null && "email" in body && typeof body.email === "string"
    ? body.email.trim().toLowerCase()
    : "";

  if (email.length > 254 || !emailPattern.test(email)) {
    return NextResponse.json({ message: "Please provide a valid email address." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  const now = Date.now();
  const previous = requestsByIp.get(ip);
  const current = !previous || previous.resetAt <= now ? { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS } : previous;
  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return NextResponse.json({ message: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  current.count += 1;
  requestsByIp.set(ip, current);

  // TODO: Save the normalized email to a database before returning success.
  console.info("Waitlist signup:", email);
  return NextResponse.json({ message: "You’re on the list. We’ll email you when we open." });
}
