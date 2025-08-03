import { Weather } from "../brightsky/types";

export async function generateWeatherDescription(
  weather: Weather
): Promise<string> {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }

  const model = "gemini-2.5-flash-lite";
  const api = "generateContent";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:${api}?key=${apiKey}`;

  const payload = {
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `Generate a brief, natural weather description for the following conditions:
                  Temperature: ${weather.temperature}°C
                  Condition: ${weather.condition}
                  Humidity: ${weather.relative_humidity}%
                  Wind: ${weather.wind_speed_10} km/h from ${weather.wind_direction_10}°
                  Cloud cover: ${weather.cloud_cover}%

                  Provide a concise, friendly description that someone could use to understand the current weather conditions.`,
          },
        ],
      },
    ],
    generationConfig: {
      thinkingConfig: {
        thinkingBudget: 0,
      },
    },
  };

  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  };

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error("Failed to generate weather description");
  }

  const data = await response.json();
  console.log(data);

  return data.candidates[0].content.parts[0].text;
}
