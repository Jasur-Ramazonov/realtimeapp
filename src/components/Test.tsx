import { useEffect, useState } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

export default function UserNotifications() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const userId = 37; // test uchun

  useEffect(() => {
    // Backend SockJS endpoint
    const socket = new SockJS("https://api-auction.tenzorsoft.uz/ws");
    const stompClient = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000, // qayta ulanish
      onConnect: () => {
        console.log("STOMP ulanish o‘rnatildi ✅");

        // backenddagi topic ga subscribe
        stompClient.subscribe(
          `/topic/notification/getAllNotifications/${userId}`,
          (message) => {
            if (message.body) {
              const data = JSON.parse(message.body);
              console.log("Yangi xabar:", data);
              setNotifications((prev) => [data, ...prev]);
            }
          }
        );
      },
      onStompError: (frame) => {
        console.error("STOMP xatosi:", frame);
      },
    });

    stompClient.activate();

    return () => {
      stompClient.deactivate();
    };
  }, []);

  return (
    <div>
      <h2>Real-time Notifications</h2>
      {notifications.length === 0 ? (
        <p>Hozircha xabar yo‘q</p>
      ) : (
        <ul>
          {notifications.map((n, i) => (
            <li key={i}>
              <strong>{n.title}</strong> — {n.body}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
