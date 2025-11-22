import webpush from "web-push";
import { subscriptions } from "../save-subscription/route";

webpush.setVapidDetails(
  process.env.VAPID_EMAIL!,
  process.env.NEXT_PUBLIC_VAPID_KEY!,
  process.env.VAPID_PRIVATE_KEY!
);

export async function POST() {
  for (const sub of subscriptions) {
    try {
      await webpush.sendNotification(
        sub as any,
        JSON.stringify({
          title: "Hello!",
          body: "This is a test push notification.",
          url: "/",
        })
      );
    } catch (error) {
      console.error("Push send error:", error);
    }
  }

  return Response.json({ message: "Push sent" });
}
