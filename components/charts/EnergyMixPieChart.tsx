import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js';

import { DailyEnergyMix } from '@/types/energy';

ChartJS.register(ArcElement, Tooltip, Legend);

interface EnergyMixPieChartProps {
  data: DailyEnergyMix;
  title: string;
  greenShareValue: number;
}

function getGreenPercentageColor(value: number): string {
  const v = Math.max(0, Math.min(100, value));

  let r, g, b;

  if (v < 50) {
    const t = v / 50;
    r = 231 + (241 - 231) * t;
    g = 76 + (196 - 76) * t;
    b = 60 + (15 - 60) * t;
  } else {
    const t = (v - 50) / 50;
    r = 241 + (39 - 241) * t;
    g = 196 + (174 - 196) * t;
    b = 15 + (96 - 15) * t;
  }

  return `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
}

function GreenEnergyPercentage({ value }: { value: number }) {
  return (
    <div className="energy-pie-green-percentage" style={{ color: getGreenPercentageColor(value)}}>
      Green energy: {value}%
    </div>
  );
}


function getColorForSource(source: string): string {
  const src = source.toLowerCase();

  const fuelMap: Record<string, string> = {
    solar:  '#27ae60',
    wind:   '#2ecc71',
    hydro:  '#1e8449',
    biomass:'#52be80',
    nuclear:'#16a085',
    coal:   '#f1c40f',
    gas:    '#f39c12',
    oil:    '#f7dc6f'
  };


  return fuelMap[src] ?? '#95a5a6';
}


export function EnergyMixPieChart({ data, title, greenShareValue }: EnergyMixPieChartProps) {

  const sources = data?.avgFuelShare ?? [];

  if (sources.length === 0) {
    return (
      <div className="energy-pie-card">
        <h3 className="energy-pie-title">{title}</h3>
        <p>No energy source data available</p>
      </div>
    );
  }

  const chartData = {
    labels: sources.filter(s => s.perc > 0).map(s => s.fuel),
    datasets: [
      {
        data: sources.filter(s => s.perc > 0).map(s => Number(s.perc.toFixed(2))),
        backgroundColor: sources.filter(s => s.perc > 0).map(s => getColorForSource(s.fuel)),
        borderWidth: 1
      }
    ]
  };

  const options: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: {
        callbacks: {
          label: (context) => `${context.label}: ${context.raw}%`
        }
      }
    }
  };

  return (
    <div className="energy-pie-card">
      <h3 className="energy-pie-title">{title}</h3>

      <GreenEnergyPercentage value={Number(greenShareValue.toFixed(2))} />

      <div className="energy-pie-chart">
        <Pie data={chartData} options={options} />
      </div>
    </div>
  );
}
