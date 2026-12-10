import { useEffect, useState } from 'react';

export interface LocalTemporalState {
  now: Date;
  hours: number;
  minutes: number;
  seconds: number;
  formattedTime: string;
  formattedShort: string;
  dayFraction: number;
  angleDegrees: number;
  dayPhase: 'Nocturnal' | 'Dawn' | 'Daylight' | 'Evening';
  timezone: string;
}

function getDayPhase(hour: number): LocalTemporalState['dayPhase'] {
  if (hour >= 5 && hour < 8) return 'Dawn';
  if (hour >= 8 && hour < 17) return 'Daylight';
  if (hour >= 17 && hour < 21) return 'Evening';
  return 'Nocturnal';
}

function computeTemporalState(date: Date): LocalTemporalState {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const pad = (n: number) => String(n).padStart(2, '0');
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  const dayFraction = totalSeconds / 86400;
  const angleDegrees = dayFraction * 360;

  let timezone = 'Local Time';
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
  } catch {
    timezone = 'Local Time';
  }

  return {
    now: date,
    hours,
    minutes,
    seconds,
    formattedTime: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
    formattedShort: `${pad(hours)}:${pad(minutes)}`,
    dayFraction,
    angleDegrees,
    dayPhase: getDayPhase(hours),
    timezone,
  };
}

export function useLocalTime(): LocalTemporalState {
  const [state, setState] = useState<LocalTemporalState>(() =>
    computeTemporalState(new Date()),
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setState(computeTemporalState(new Date()));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return state;
}
