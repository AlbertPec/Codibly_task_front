import { httpGet } from "@/api/httpClient";
import { EnergyMix, ChargingRecommendation } from "@/types/energy";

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
