import { useQuery } from "@tanstack/react-query";
import { WeatherData } from "../brightsky/types";

interface UseWeatherOptions {
  lat?: number;
  lon?: number;
  enabled?: boolean;
}

async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const response = await fetch(
    `/brightsky/current-weather?lat=${lat}&lon=${lon}`
  );

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const weatherData = await response.json();

  return weatherData;
}

export function useWeather({ lat, lon, enabled = true }: UseWeatherOptions) {
  return useQuery({
    queryKey: ["weather", lat, lon],
    queryFn: () => fetchWeather(lat!, lon!),
    enabled: enabled && !!lat && !!lon,
  });
}
