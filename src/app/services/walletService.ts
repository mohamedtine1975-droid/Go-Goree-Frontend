import { laravelClient } from "../api/laravelClient";
import type { Mouvement } from "../types/wallet";

export interface SoldeWallet {
  soldeGlobal: number;
  walletsActifs: number;
  rechargementsMois: number;
}

export async function getSoldeWallet(): Promise<SoldeWallet> {
  const { data } = await laravelClient.get<SoldeWallet>("/wallet/solde");
  return data;
}

export async function listMouvements(): Promise<Mouvement[]> {
  const { data } = await laravelClient.get<Mouvement[]>("/wallet/mouvements");
  return data;
}

export async function listRechargements(): Promise<Mouvement[]> {
  const { data } = await laravelClient.get<Mouvement[]>("/wallet/rechargements");
  return data;
}

export async function listDebits(): Promise<Mouvement[]> {
  const { data } = await laravelClient.get<Mouvement[]>("/wallet/debits");
  return data;
}
