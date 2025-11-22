"use client";

import { useCallback, useEffect, useState } from "react";
import { getFcmToken, onFcmMessage } from "@/lib/firebase";

export default function useFCM() {
  const [token, setToken] = useState<string | null>(null);
  const [permission, setPermission] = useState<NotificationPermission>(
    typeof window !== "undefined" ? Notification.permission : "default"
  );

  const requestPermissionAndGetToken = useCallback(async () => {
    if (typeof window === "undefined") return null;

    const permissionResult = await Notification.requestPermission();
    setPermission(permissionResult);

    if (permissionResult !== "granted") {
      console.warn("Notification permission not granted");
      return null;
    }

    const t = await getFcmToken();
    setToken(t);
    return t;
  }, []);

  useEffect(() => {
    const unsubscribe = onFcmMessage((payload) => {
      console.log("Foreground message received:", payload);
      // Optionally show a toast or custom UI here
    });

    return () => {
      // onMessage returns unsubscribe function but Firebase types make it optional
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, []);

  return {
    token,
    permission,
    requestPermissionAndGetToken,
    setToken,
  };
}
