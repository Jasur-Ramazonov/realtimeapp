import axios from "axios";
import { User } from "../types/userTypes";
import { Notification } from "../types/notifications";

export async function getAllUsers(callback: (res: User[]) => void) {
  try {
    const res = await axios.get(
      "https://api-auction.tenzorsoft.uz/user/getAllUsers"
    );
    callback(res.data.meta.list);
  } catch (error) {
    console.log(error);
  }
}

export async function getNotification(
  id: string,
  callback: (res: Notification[]) => void
) {
  try {
    const res = await axios.get(
      `https://api-auction.tenzorsoft.uz/notification/getAllNotifications/${id}`
    );
    callback(res.data.data);
  } catch (error) {
    console.log(error);
  }
}
