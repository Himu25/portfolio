import { useEffect, useState } from "react";

// Fixed city centres for the illustrations. No visitor location is requested.
export const cities = {
  una: { label: "Una, Himachal Pradesh", lat: 31.47, lon: 76.27 },
  delhi: { label: "New Delhi", lat: 28.61, lon: 77.21 },
  bengaluru: { label: "Bengaluru", lat: 12.97, lon: 77.59 },
  noida: { label: "Noida", lat: 28.54, lon: 77.39 },
};
export type City = keyof typeof cities;
export type Conditions = {
  temperature: number;
  day: boolean;
  sky: "Clear" | "Partly cloudy" | "Overcast" | "Fog" | "Rain" | "Snow" | "Thunderstorms";
  time: number;
};

function sky(code: number): Conditions["sky"] {
  if (code >= 95) return "Thunderstorms";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "Snow";
  if (code >= 51) return "Rain";
  if (code >= 45) return "Fog";
  if (code === 3) return "Overcast";
  if (code === 2) return "Partly cloudy";
  return "Clear";
}

const keys = Object.keys(cities) as City[];
const url =
  "https://api.open-meteo.com/v1/forecast?latitude=" +
  keys.map((k) => cities[k].lat).join(",") +
  "&longitude=" +
  keys.map((k) => cities[k].lon).join(",") +
  "&current=temperature_2m,weather_code,is_day&timeformat=unixtime";
const interval = 15 * 60 * 1000;
type Readings = Partial<Record<City, Conditions>>;

export function useWeather() {
  const [readings, setReadings] = useState<Readings>({});
  useEffect(() => {
    let pending: AbortController | undefined;
    let lastCheck = 0;
    async function refresh() {
      if (document.hidden || pending || Date.now() - lastCheck < interval) return;
      lastCheck = Date.now();
      const controller = new AbortController();
      pending = controller;
      const timer = setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          referrerPolicy: "no-referrer",
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Weather unavailable");
        const data = await response.json();
        const next: Readings = {};
        keys.forEach((key, i) => {
          const c = data?.[i]?.current;
          if (
            !c ||
            !Number.isFinite(c.temperature_2m) ||
            !Number.isFinite(c.weather_code) ||
            ![0, 1].includes(c.is_day) ||
            !Number.isFinite(c.time) ||
            Math.abs(Date.now() - c.time * 1000) > 2 * interval
          )
            return;
          next[key] = {
            temperature: Math.round(c.temperature_2m),
            day: c.is_day === 1,
            sky: sky(c.weather_code),
            time: c.time * 1000,
          };
        });
        if (!controller.signal.aborted) setReadings(next);
      } catch {
        setReadings({});
      } finally {
        clearTimeout(timer);
        pending = undefined;
      }
    }
    refresh();
    const tick = setInterval(refresh, interval);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      pending?.abort();
      clearInterval(tick);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return readings;
}
