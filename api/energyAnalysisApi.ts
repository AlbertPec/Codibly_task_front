import { httpGet } from "@/api/httpClient.ts";
import { EnergyMix, ChargingRecommendation } from "@/types/energy.ts";

export function getAverageEnergySources(): Promise<EnergyMix> {
  return httpGet<EnergyMix>("/energy-mix");
}

export function getChargingRecommendation(
  windowHours: number
): Promise<ChargingRecommendation> {
  return httpGet<ChargingRecommendation>("/optimal-charging-window", {
    windowHours,
  });
}
