"use client";

import { useEffect, useState } from "react";
import { getAverageEnergySources } from "@/api/energyAnalysisApi";
import { EnergyMix } from "@/types/energy";

export function useAverageEnergySources() {
  const [data, setData] = useState<EnergyMix | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAverageEnergySources()
      .then((res: EnergyMix) => {
        setData([res.today, res.tomorrow, res.afterTomorrow]);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
