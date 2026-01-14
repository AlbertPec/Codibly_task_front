export interface FuelShare {
  fuel: string;
  perc: number;
}

export interface DailyEnergyMix {
  date: string;
  avgFuelShare: FuelShare[];
  cleanEnergyPercentage: number;
}

export interface EnergyMix {
  today: DailyEnergyMix;
  tomorrow: DailyEnergyMix;
  afterTomorrow: DailyEnergyMix;
}

export interface ChargingRecommendation {
  windowDateTimeStart: string;
  windowDateTimeEnd: string;
  avgCleanEnergyPercentage: number;
}
