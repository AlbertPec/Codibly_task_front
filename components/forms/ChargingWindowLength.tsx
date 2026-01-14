import { useState, useEffect   } from 'react';
import { useChargingRecommendation } from '@/hooks/useChargingRecommendation';

type TimeWindow = {
  start: Date;
  end: Date;
};

function formatTimeHM(date: Date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatDayMonth(date: Date) {
  return date.toLocaleDateString([], { day: '2-digit', month: '2-digit' });
}


function Timeline48h({ window, greenShare }: { window: TimeWindow | null; greenShare?: number }) {
  const now = new Date();
  const end48h = new Date(now.getTime() + 48 * 60 * 60 * 1000);
  const totalMs = end48h.getTime() - now.getTime();

  const dayMarks: Date[] = [];
  let nextDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
  while (nextDay <= end48h) {
    dayMarks.push(new Date(nextDay));
    nextDay.setDate(nextDay.getDate() + 1);
  }

  function positionFor(date: Date) {
    const clamped = Math.min(Math.max(date.getTime(), now.getTime()), end48h.getTime());
    return ((clamped - now.getTime()) / totalMs) * 100;
  }

  let left = 0;
  let width = 0;
  if (window) {
    left = positionFor(window.start);
    width = positionFor(window.end) - left;
  }

  const minLabelSpacing = 8;

  let startLabelTransform = 'translateX(-50%)';
  let endLabelTransform = 'translateX(-50%)';

  if (window) { 
    const distance = width;
    if (distance < minLabelSpacing) { // if labels colide with eachother
      startLabelTransform = 'translateX(-100%)';
      endLabelTransform = 'translateX(0%)';
    }
  }

  return (
    <div className="timeline48h-container">
      {/* Timeline bar */}
      <div className="timeline48h-bar">
        {window && (
          <>
            {/* Charging window bar */}
            <div
              className="timeline48h-window"
              style={{ left: `${left}%`, width: `${width}%`, transform: 'translateX(0)' }}
            />

            {/* Window start time label */}
            <div
              className="timeline48h-label-start"
              style={{ left: `${left}%`, transform: startLabelTransform }}
            >
              {formatTimeHM(window.start)}
            </div>

            {/* Window end time label */}
            <div
              className="timeline48h-label-end"
              style={{ left: `${left + width}%`, transform: endLabelTransform }}
            >
              {formatTimeHM(window.end)}
            </div>
          </>
        )}

        {/* Start of day mark */}
        {dayMarks.map((d, i) => {
          const leftPercent = positionFor(d);
          return (
            <div
              key={i}
              className="timeline48h-daymark"
              style={{ left: `${leftPercent}%` }}
            />
          );
        })}
      </div>

      {/* Days labels */}
      <div className="timeline48h-days">
        {dayMarks.map((d, i) => {
          const leftPercent = positionFor(d);
          return (
            <div
              key={i}
              className="timeline48h-day-label"
              style={{ left: `${leftPercent}%` }}
            >
              {formatDayMonth(d)}
            </div>
          );
        })}
      </div>

      {window && (
        <div className="timeline48h-summary">
          Recomended charging window: {formatDayMonth(window.start)} {formatTimeHM(window.start)} - {formatDayMonth(window.end)} {formatTimeHM(window.end)}
          {greenShare !== undefined && ` | Green energy share: ${greenShare.toFixed(0)}%`}
        </div>
      )}

    </div>
  );
}

export function ChargingWindowLength() {
  const [hours, setHours] = useState<number>(1);
  const [timeWindow, setTimeWindow] = useState<TimeWindow | null>(null);

  const { result, loading, error, requestRecommendation } = useChargingRecommendation();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    requestRecommendation(hours);
  }

  useEffect(() => {
    if (result) {
      setTimeWindow({
        start: new Date(result.windowDateTimeStart),
        end: new Date(result.windowDateTimeEnd),
      });
    }
  }, [result]);

  return (
    <div className="charging-window-container">
      <h3 className="charging-window-title">Charging time selection</h3>

      <form onSubmit={handleSubmit} className="charging-window-form">
        <label>
          Duration (1-6 h):
          <input
            type="number"
            min={1}
            max={6}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            style={{ marginLeft: '0.5rem', width: '3rem' }}
          />
        </label>
        <button type="submit" style={{ padding: '0.25rem 0.5rem' }}>Calculate</button>
      </form>

      {loading && <p>Loading recommendation...</p>}
      {error && <p className="charging-window-error">Error: {error}</p>}

      <Timeline48h 
      window={timeWindow} 
      greenShare={result?.avgCleanEnergyPercentage} />
    </div>
  );
}