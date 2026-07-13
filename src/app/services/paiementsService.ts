import { laravelClient } from "../api/laravelClient";
import type { Transaction, PaiementRepartition } from "../types/paiements";

export async function listTransactions(): Promise<Transaction[]> {
  const { data } = await laravelClient.get<Transaction[]>("/paiements/transactions");
  return data;
}

export async function getRepartitionPaiements(): Promise<PaiementRepartition[]> {
  const { data } = await laravelClient.get<PaiementRepartition[]>("/paiements/repartition");
  return data;
}

export async function listPaiementsMethode(
  methode: "wave" | "orange" | "yas" | "carte"
): Promise<Transaction[]> {
  const { data } = await laravelClient.get<Transaction[]>(`/paiements/${methode}`);
  return data;
}
