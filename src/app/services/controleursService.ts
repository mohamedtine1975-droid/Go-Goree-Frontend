import { goClient } from "../api/goClient";
import type { Controleur } from "../types/controleurs";

export async function listControleurs(): Promise<Controleur[]> {
  const { data } = await goClient.get<Controleur[]>("/controleurs");
  return data;
}

export async function getControleur(id: string): Promise<Controleur> {
  const { data } = await goClient.get<Controleur>(`/controleurs/${id}`);
  return data;
}

export async function getPlanningControleurs(): Promise<Controleur[]> {
  const { data } = await goClient.get<Controleur[]>("/controleurs/planning");
  return data;
}
