import {
  CoordinatesSchema,
  WeatherDataSchema,
  type WeatherData,
} from "./types";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    // Validate input parameters using Zod
    const validationResult = CoordinatesSchema.safeParse({
      lat: searchParams.get("lat"),
      lon: searchParams.get("lon"),
    });

    if (!validationResult.success) {
      return Response.json(
        {
          error: "Invalid parameters",
          details: validationResult.error.issues.map((issue) => issue.message),
        },
        { status: 400 }
      );
    }

    const { lat: latitude, lon: longitude } = validationResult.data;

    // Call Bright Sky API
    const brightSkyUrl = `https://api.brightsky.dev/current_weather?lat=${latitude}&lon=${longitude}`;

    const response = await fetch(brightSkyUrl, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Bright Sky API error:", response.status, errorText);

      return Response.json({ error: "API error" }, { status: 500 });
    }

    const rawWeatherData = await response.json();

    // Validate the response data using Zod
    const weatherDataResult = WeatherDataSchema.safeParse(rawWeatherData);

    if (!weatherDataResult.success) {
      console.error("Invalid weather data structure:", weatherDataResult.error);
      return Response.json(
        { error: "Invalid weather data received from service" },
        { status: 500 }
      );
    }

    const weatherData: WeatherData = weatherDataResult.data;

    return Response.json(weatherData);
  } catch (error) {
    console.error("Error fetching weather data:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
