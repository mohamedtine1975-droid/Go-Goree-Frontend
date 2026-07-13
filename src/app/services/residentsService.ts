import { laravelClient } from "../api/laravelClient";
import type { DemandeResident } from "../types/residents";

export async function listDemandesResidents(): Promise<DemandeResident[]> {
  const { data } = await laravelClient.get<DemandeResident[]>("/residents");
  return data;
}

export async function listDemandesEnAttente(): Promise<DemandeResident[]> {
  const { data } = await laravelClient.get<DemandeResident[]>("/residents/en-attente");
  return data;
}

export async function listDemandesRefusees(): Promise<DemandeResident[]> {
  const { data } = await laravelClient.get<DemandeResident[]>("/residents/refusees");
  return data;
}

export async function listDemandesHistorique(): Promise<DemandeResident[]> {
  const { data } = await laravelClient.get<DemandeResident[]>("/residents/historique");
  return data;
}

export async function traiterDemande(
  id: string,
  statut: "validee" | "refusee",
  motif?: string
): Promise<DemandeResident> {
  const { data } = await laravelClient.patch<DemandeResident>(`/residents/${id}`, { statut, motif });
  return data;
}
