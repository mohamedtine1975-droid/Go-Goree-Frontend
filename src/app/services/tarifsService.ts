import { laravelClient } from "../api/laravelClient";
import type { TarifCategorie } from "../types/tarifs";

export async function listCategoriesTarifs(): Promise<TarifCategorie[]> {
  const { data } = await laravelClient.get<TarifCategorie[]>("/tarifs/categories");
  return data;
}

export async function listHorairesTarifs(): Promise<unknown[]> {
  const { data } = await laravelClient.get("/tarifs/horaires");
  return data;
}

export async function updateGrilleTarifs(payload: TarifCategorie[]): Promise<TarifCategorie[]> {
  const { data } = await laravelClient.put<TarifCategorie[]>("/tarifs", payload);
  return data;
}
