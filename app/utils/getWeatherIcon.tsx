import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
  Wind,
  Zap,
} from "lucide-react-native";
import { ComponentType } from "react";

export type WeatherIconType =
  | "clear-day"
  | "clear-night"
  | "partly-cloudy-day"
  | "partly-cloudy-night"
  | "cloudy"
  | "fog"
  | "wind"
  | "rain"
  | "sleet"
  | "snow"
  | "hail"
  | "thunderstorm"
  | null;

interface IconProps {
  size?: number;
  color?: string;
}

export function getWeatherIcon(
  iconType: WeatherIconType
): ComponentType<IconProps> {
  switch (iconType) {
    case "clear-day":
      return Sun;
    case "clear-night":
      return Moon;
    case "partly-cloudy-day":
      return CloudSun;
    case "partly-cloudy-night":
      return CloudMoon;
    case "cloudy":
      return Cloud;
    case "fog":
      return CloudFog;
    case "wind":
      return Wind;
    case "rain":
      return CloudRain;
    case "sleet":
      return CloudDrizzle; // Using CloudDrizzle for sleet as it represents mixed precipitation
    case "snow":
      return CloudSnow;
    case "hail":
      return CloudHail;
    case "thunderstorm":
      return Zap;
    case null:
    default:
      return Cloud; // Default fallback icon
  }
}
