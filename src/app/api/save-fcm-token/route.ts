// app/api/save-fcm-token/route.ts
import { NextResponse } from "next/server";

let tokens: string[] = []; // replace with DB (Mongo/Postgres) later

export async function POST(req: Request) {
  try {
    const { token } = await req.json();
    if (!token)
      return NextResponse.json(
        { ok: false, error: "Missing token" },
        { status: 400 }
      );

    if (!tokens.includes(token)) tokens.push(token);

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Invalid body" },
      { status: 400 }
    );
  }
}

export { tokens };
