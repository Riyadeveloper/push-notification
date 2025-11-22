import { NextResponse } from "next/server";

// We use "any" here because it is *browser-defined*, not app-defined
let subscriptions: any[] = [];

export async function POST(req: Request) {
  const sub = await req.json();
  subscriptions.push(sub);
  return NextResponse.json({ success: true });
}

export { subscriptions };
