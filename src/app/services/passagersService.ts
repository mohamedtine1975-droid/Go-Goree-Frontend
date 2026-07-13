import { laravelClient } from "../api/laravelClient";
import type { Passager } from "../types/passagers";

export async function listPassagers(): Promise<Passager[]> {
  const { data } = await laravelClient.get<Passager[]>("/passagers");
  return data;
}

export async function getPassager(id: string): Promise<Passager> {
  const { data } = await laravelClient.get<Passager>(`/passagers/${id}`);
  return data;
}
