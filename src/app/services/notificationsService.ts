import { laravelClient } from "../api/laravelClient";
import type { Notification } from "../types/notifications";

export async function listNotifications(): Promise<Notification[]> {
  const { data } = await laravelClient.get<Notification[]>("/notifications");
  return data;
}

export async function envoyerNotification(payload: Partial<Notification>): Promise<Notification> {
  const { data } = await laravelClient.post<Notification>("/notifications", payload);
  return data;
}

export async function listSms(): Promise<Notification[]> {
  const { data } = await laravelClient.get<Notification[]>("/notifications/sms");
  return data;
}

export async function listEmails(): Promise<Notification[]> {
  const { data } = await laravelClient.get<Notification[]>("/notifications/email");
  return data;
}

export async function listPush(): Promise<Notification[]> {
  const { data } = await laravelClient.get<Notification[]>("/notifications/push");
  return data;
}

export async function listInApp(): Promise<Notification[]> {
  const { data } = await laravelClient.get<Notification[]>("/notifications/in-app");
  return data;
}

export async function getHistoriqueNotifications(): Promise<Notification[]> {
  const { data } = await laravelClient.get<Notification[]>("/notifications/historique");
  return data;
}
