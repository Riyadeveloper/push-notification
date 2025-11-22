// src/lib/firebase.ts
"use client";

import { initializeApp } from "firebase/app";
import {
  getMessaging,
  getToken,
  onMessage,
  Messaging,
} from "firebase/messaging";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || undefined,
};

const app = initializeApp(firebaseConfig);

let messagingInstance: Messaging | null = null;

export function getFirebaseMessaging() {
  if (typeof window === "undefined") return null;
  if (!messagingInstance) {
    messagingInstance = getMessaging(app);
  }
  return messagingInstance;
}

/**
 * Request permission and get FCM token (web push token).
 * Returns token string or null.
 */
export async function getFcmToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const messaging = getFirebaseMessaging();
  if (!messaging) return null;

  try {
    // ensure SW is registered
    if ("serviceWorker" in navigator) {
      await navigator.serviceWorker.register("/firebase-messaging-sw.js");
    }

    const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!;
    const currentToken = await getToken(messaging, { vapidKey });
    return currentToken || null;
  } catch (err) {
    console.error("FCM getToken error:", err);
    return null;
  }
}

/**
 * Listen for foreground messages (when page open)
 */
export function onFcmMessage(callback: (payload: any) => void) {
  const messaging = getFirebaseMessaging();
  if (!messaging) return () => {};
  return onMessage(messaging, (payload) => {
    callback(payload);
  });
}
