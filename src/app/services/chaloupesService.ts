import { laravelClient } from "../api/laravelClient";
import type { Chaloupe } from "../types/chaloupes";

export async function listChaloupes(): Promise<Chaloupe[]> {
  const { data } = await laravelClient.get<Chaloupe[]>("/chaloupes");
  return data;
}

export async function getChaloupe(id: string): Promise<Chaloupe> {
  const { data } = await laravelClient.get<Chaloupe>(`/chaloupes/${id}`);
  return data;
}

export async function updateStatutChaloupe(id: string, statut: string): Promise<Chaloupe> {
  const { data } = await laravelClient.patch<Chaloupe>(`/chaloupes/${id}/statut`, { statut });
  return data;
}

export async function getMaintenanceChaloupes(): Promise<Chaloupe[]> {
  const { data } = await laravelClient.get<Chaloupe[]>("/chaloupes/maintenance");
  return data;
}

export async function getPlanningChaloupes(): Promise<Chaloupe[]> {
  const { data } = await laravelClient.get<Chaloupe[]>("/chaloupes/planning");
  return data;
}
