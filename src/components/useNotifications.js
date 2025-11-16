import { useContext } from "react";
import { NotificationContext, NotificationUpdateContext } from "./NotificationContext";

export const useNotifications=()=>useContext(NotificationContext);
export const useNotificationActions=()=>useContext(NotificationUpdateContext)