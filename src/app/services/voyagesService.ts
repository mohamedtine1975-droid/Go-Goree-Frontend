import { laravelClient } from "../api/laravelClient";
import type { Voyage } from "../types/voyages";

export async function listVoyages(): Promise<Voyage[]> {
  const { data } = await laravelClient.get<Voyage[]>("/voyages");
  return data;
}

export async function getVoyage(id: string): Promise<Voyage> {
  const { data } = await laravelClient.get<Voyage>(`/voyages/${id}`);
  return data;
}

export async function createVoyage(payload: Partial<Voyage>): Promise<Voyage> {
  const { data } = await laravelClient.post<Voyage>("/voyages", payload);
  return data;
}

export async function updateVoyage(id: string, payload: Partial<Voyage>): Promise<Voyage> {
  const { data } = await laravelClient.put<Voyage>(`/voyages/${id}`, payload);
  return data;
}

export async function deleteVoyage(id: string): Promise<void> {
  await laravelClient.delete(`/voyages/${id}`);
}

export async function getVoyagesDuJour(): Promise<Voyage[]> {
  const { data } = await laravelClient.get<Voyage[]>("/voyages/du-jour");
  return data;
}

export async function getVoyagesHistorique(): Promise<Voyage[]> {
  const { data } = await laravelClient.get<Voyage[]>("/voyages/historique");
  return data;
}
