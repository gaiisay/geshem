import { z } from "zod";

// Zod schemas for validation
export const CoordinatesSchema = z.object({
  lat: z.string().transform((val) => {
    const parsed = parseFloat(val);
    if (isNaN(parsed)) {
      throw new Error("Invalid latitude");
    }
    if (parsed < -90 || parsed > 90) {
      throw new Error("Latitude must be between -90 and 90");
    }
    return parsed;
  }),
  lon: z.string().transform((val) => {
    const parsed = parseFloat(val);
    if (isNaN(parsed)) {
      throw new Error("Invalid longitude");
    }
    if (parsed < -180 || parsed > 180) {
      throw new Error("Longitude must be between -180 and 180");
    }
    return parsed;
  }),
});

export const WeatherSchema = z.object({
  timestamp: z.string(),
  source_id: z.number(),
  cloud_cover: z.number().optional().nullable(),
  condition: z.string().optional().nullable(),
  dew_point: z.number().optional().nullable(),
  icon: z.string().optional().nullable(),
  pressure_msl: z
    .number()
    .optional()
    .nullable()
    .transform((val) => {
      if (!val || val === null) {
        return null;
      }
      return Math.round(val);
    }),
  relative_humidity: z.number().optional().nullable(),
  temperature: z
    .number()
    .optional()
    .nullable()
    .transform((val) => {
      if (!val || val === null) {
        return null;
      }
      return Math.round(val);
    }),
  visibility: z.number().optional().nullable(),
  fallback_source_ids: z.record(z.string(), z.number()).optional().nullable(),
  precipitation_10: z.number().optional().nullable(),
  precipitation_30: z.number().optional().nullable(),
  precipitation_60: z.number().optional().nullable(),
  solar_10: z.number().optional().nullable(),
  solar_30: z.number().optional().nullable(),
  solar_60: z.number().optional().nullable(),
  sunshine_30: z.number().optional().nullable(),
  sunshine_60: z.number().optional().nullable(),
  wind_direction_10: z.number().optional().nullable(),
  wind_direction_30: z.number().optional().nullable(),
  wind_direction_60: z.number().optional().nullable(),
  wind_speed_10: z
    .number()
    .optional()
    .nullable()
    .transform((val) => {
      if (!val || val === null) {
        return null;
      }
      return Math.round(val);
    }),
  wind_speed_30: z.number().optional().nullable(),
  wind_speed_60: z.number().optional().nullable(),
  wind_gust_direction_10: z.number().optional().nullable(),
  wind_gust_direction_30: z.number().optional().nullable(),
  wind_gust_direction_60: z.number().optional().nullable(),
  wind_gust_speed_10: z.number().optional().nullable(),
  wind_gust_speed_30: z.number().optional().nullable(),
  wind_gust_speed_60: z.number().optional().nullable(),
});

export const SourceSchema = z.object({
  id: z.number(),
  dwd_station_id: z.string().nullable(),
  wmo_station_id: z.string().nullable(),
  station_name: z.string().nullable(),
  observation_type: z.string().nullable(),
  first_record: z.string().nullable(),
  last_record: z.string().nullable(),
  lat: z.number().nullable(),
  lon: z.number().nullable(),
  height: z.number().nullable(),
  distance: z.number().nullable(),
});

export const WeatherDataSchema = z.object({
  weather: WeatherSchema,
  sources: z.array(SourceSchema),
});

// Radar-specific schemas
export const RadarDataSchema = z.object({
  radar: z.array(
    z.object({
      timestamp: z.string(),
      source: z.string(),
      precipitation_5: z.string(),
    })
  ),
  geometry: z.object({
    coordinates: z.array(z.array(z.number()).length(2)),
    type: z.string(),
  }),
  bbox: z.array(z.number()).length(4).nullable(),
  latlon_position: z
    .object({
      x: z.number(),
      y: z.number(),
    })
    .nullable(),
});

// Inferred types from schemas
export type WeatherData = z.infer<typeof WeatherDataSchema>;
export type Weather = z.infer<typeof WeatherSchema>;
export type Source = z.infer<typeof SourceSchema>;
export type RadarData = z.infer<typeof RadarDataSchema>;
