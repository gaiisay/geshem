import { useQuery } from "@tanstack/react-query";
import { RadarData } from "../brightsky/types";

interface UseRadarOptions {
  lat?: number;
  lon?: number;
  date?: string;
  last?: number;
  enabled?: boolean;
}

interface RadarFrame {
  timestamp: string;
  source: string;
  precipitation_5: string; // Base64 encoded radar data
  formattedTime: string;
  radarImageUrl: string; // Data URL for displaying radar image
  hasData: boolean; // Whether this frame has actual radar data
}

async function fetchRadar(
  lat: number,
  lon: number,
  date?: string,
  last?: number
): Promise<RadarData> {
  let url = `/brightsky/radar?lat=${lat}&lon=${lon}`;

  if (date) {
    url += `&date=${date}`;
  }

  if (last) {
    url += `&last=${last}`;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Radar API error: ${response.status}`);
  }

  const radarData = await response.json();

  return radarData;
}

// Helper function to format timestamp for display
function formatTimestampForDisplay(timestamp: string): string {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

// Helper function to create data URL from base64 radar data
function createRadarImageUrl(precipitation_5: string): string {
  if (!precipitation_5 || precipitation_5.length < 100) {
    return ""; // Not enough data to be a valid radar image
  }
  return `data:image/png;base64,${precipitation_5}`;
}

// Helper function to check if radar data is valid
function hasValidRadarData(precipitation_5: string): boolean {
  return Boolean(precipitation_5 && precipitation_5.length > 100);
}

export function useRadar({
  lat,
  lon,
  date,
  last,
  enabled = true,
}: UseRadarOptions) {
  const query = useQuery({
    queryKey: ["radar", lat, lon, date, last],
    queryFn: () => fetchRadar(lat!, lon!, date, last),
    enabled: enabled && !!lat && !!lon,
  });

  // Process radar data with proper formatting
  const processedRadarData = query.data
    ? {
        ...query.data,
        frames: query.data.radar.map(
          (radarItem): RadarFrame => ({
            timestamp: radarItem.timestamp,
            source: radarItem.source,
            precipitation_5: radarItem.precipitation_5, // Base64 encoded radar data
            formattedTime: formatTimestampForDisplay(radarItem.timestamp),
            radarImageUrl: createRadarImageUrl(radarItem.precipitation_5),
            hasData: hasValidRadarData(radarItem.precipitation_5),
          })
        ),
      }
    : null;

  return {
    ...query,
    data: processedRadarData,
    frames: processedRadarData?.frames || [],
    latestFrame: processedRadarData?.frames?.[0] || null,
    geometry: query.data?.geometry || null,
    bbox: query.data?.bbox || null,
  };
}
