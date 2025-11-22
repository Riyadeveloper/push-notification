importScripts(
  "https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyA3h0qz-LnamZsPEXXq1s7zfX1gFmbdgVE",
  authDomain: "test-notification-work.firebaseapp.com",
  projectId: "test-notification-work",
  messagingSenderId: "181013476048",
  appId: "1:181013476048:web:1976cabd50204796df24d5",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background msg:", payload);

  const notificationTitle = payload.notification?.title || "Notification";
  const notificationOptions = {
    body: payload.notification?.body,
    icon: "/icon-192.png",
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
