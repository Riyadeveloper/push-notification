// app/api/send-fcm/route.ts
import { NextResponse } from "next/server";
import { tokens } from "../save-fcm-token/route";

const FCM_SEND_URL = "https://fcm.googleapis.com/fcm/send";
const SERVER_KEY = process.env.FCM_SERVER_KEY!; // must be set in .env.local

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const title = body.title || "Hello!";
    const message = body.message || "Test notification from server";
    const targetToken = body.token; // optional: single token
    const registration_ids = targetToken ? [targetToken] : tokens;

    if (!registration_ids.length) {
      return NextResponse.json(
        { ok: false, error: "No tokens" },
        { status: 400 }
      );
    }

    const payload = {
      registration_ids,
      priority: "high",
      notification: {
        title,
        body: message,
        click_action: body.url || "/", // used by firebase-messaging-sw.js if present
        icon: body.icon || "/icons/icon-192x192.png",
      },
      data: body.data || {}, // optional custom data
    };

    const res = await fetch(FCM_SEND_URL, {
      method: "POST",
      headers: {
        Authorization: `key=${SERVER_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const json = await res.json();
    return NextResponse.json({ ok: true, result: json });
  } catch (err) {
    console.error("send-fcm error", err);
    return NextResponse.json(
      { ok: false, error: String(err) },
      { status: 500 }
    );
  }
}
