import { CoordinatesSchema, RadarDataSchema, type RadarData } from "./types";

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

    // Optional parameters
    const date = searchParams.get("date");
    const last = searchParams.get("last");

    // Build Bright Sky radar API URL
    let brightSkyUrl = `https://api.brightsky.dev/radar?lat=${latitude}&lon=${longitude}`;

    if (date) {
      brightSkyUrl += `&date=${date}`;
    }

    if (last) {
      brightSkyUrl += `&last=${last}`;
    }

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

    const rawRadarData = await response.json();

    // Validate the response data using Zod
    const radarDataResult = RadarDataSchema.safeParse(rawRadarData);

    if (!radarDataResult.success) {
      console.error("Invalid radar data structure:", radarDataResult.error);
      return Response.json(
        { error: "Invalid radar data received from service" },
        { status: 500 }
      );
    }

    const radarData: RadarData = radarDataResult.data;

    return Response.json(radarData);
  } catch (error) {
    console.error("Error fetching radar data:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
