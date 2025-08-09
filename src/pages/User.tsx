import { useEffect, useState } from "react";
import { getNotification } from "../services/api";
import { useSelector } from "react-redux";
import { RootState } from "../services/store";
import { Notification } from "../types/notifications";
import {
  onMessageListener,
  requestFirebaseNotificationPermission,
} from "../services/fcm";
import axios from "axios";

const User = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const userId = useSelector((state: RootState) => state.myReducer.userId);
  useEffect(() => {
    getNotification(userId, (res) => {
      setNotifications(res);
    });
    getToken();
    onMessageListener(() => {
      alert(`Notification`);
    });
  }, []);

  async function getToken() {
    try {
      const token = await requestFirebaseNotificationPermission();
      console.log(token);

      await axios.post(
        `https://api-auction.tenzorsoft.uz/notification/setFireBaseToken?token=${token}&userId=${userId}`,
        null
      );
      console.log("Token backendga yuborildi");
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div className="p-4">
      <p>{userId}</p>
      <p className="text-center font-bold text-2xl text-black mt-5">
        Notifications
      </p>
      <div className="grid grid-cols-7 gap-5">
        {notifications.map((notify, i) => {
          return (
            <div
              key={i}
              className="w-[200px] h-fit rounded-md p-4 bg-blue-600 text-white"
            >
              <p>{notify.title}</p>
              <p>{notify.body}</p>
              <p>{notify.createdAt.slice(0, 10)}</p>
              <p>{notify.createdAt.slice(11, 19)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default User;
