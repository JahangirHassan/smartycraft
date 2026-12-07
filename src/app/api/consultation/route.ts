import { NextResponse } from "next/server";

interface ConsultationPayload {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  goals?: unknown;
  context?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ConsultationPayload;

  try {
    body = (await request.json()) as ConsultationPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  const goals = typeof body.goals === "string" ? body.goals.trim() : "";

  if (!name || name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid work email address." },
      { status: 400 }
    );
  }

  if (!topic) {
    return NextResponse.json(
      { error: "Please select a focus area." },
      { status: 400 }
    );
  }

  if (!goals || goals.length < 5) {
    return NextResponse.json(
      { error: "Please share a brief overview of your project goals." },
      { status: 400 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      receivedAt: new Date().toISOString(),
    },
    { status: 200 }
  );
}
