"use client";

import useFCM from "@/hooks/useFCM";

export default function Test() {
  const { token, requestPermissionAndGetToken } = useFCM();

  const handleEnable = async () => {
    const t = await requestPermissionAndGetToken();
    if (t) {
      // send token to your server to save (subscribe user)
      await fetch("/api/save-fcm-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: t }),
      });
      alert("Notifications enabled!");
    } else {
      alert("Could not get token.");
    }
  };

  return (
    <div>
      <button
        onClick={handleEnable}
        className="px-4 py-2 bg-blue-600 text-white rounded-md"
      >
        Enable Notifications
      </button>
      {token && <p className="mt-2 text-sm">Token saved.</p>}
    </div>
  );
}
