import { laravelClient } from "../api/laravelClient";
import type { Billet } from "../types/billets";

export async function listBillets(): Promise<Billet[]> {
  const { data } = await laravelClient.get<Billet[]>("/billets");
  return data;
}

export async function getBillet(id: string): Promise<Billet> {
  const { data } = await laravelClient.get<Billet>(`/billets/${id}`);
  return data;
}

export async function createBillet(payload: Partial<Billet>): Promise<Billet> {
  const { data } = await laravelClient.post<Billet>("/billets", payload);
  return data;
}

export async function imprimerBillet(id: string): Promise<void> {
  await laravelClient.get(`/billets/${id}/imprimer`, { responseType: "blob" });
}

export async function exportBillets(format: "pdf" | "excel" | "csv"): Promise<void> {
  await laravelClient.get(`/billets/export/${format}`, { responseType: "blob" });
}
