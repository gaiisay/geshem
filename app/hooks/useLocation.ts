import * as Location from "expo-location";
import { useEffect, useState } from "react";

interface UseLocationReturn {
  location: Location.LocationObject | null;
  locationPermission: Location.PermissionStatus | null;
  locationName: string;
  district: string;
  isLoading: boolean;
  error: string | null;
}

export function useLocation(): UseLocationReturn {
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null
  );
  const [locationPermission, setLocationPermission] =
    useState<Location.PermissionStatus | null>(null);
  const [locationName, setLocationName] = useState<string>(
    "Loading location..."
  );
  const [district, setDistrict] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Request location permissions
        const { status } = await Location.requestForegroundPermissionsAsync();
        setLocationPermission(status);

        if (status !== "granted") {
          setError("Location permission denied");
          setLocationName("Location access denied");
          setIsLoading(false);
          return;
        }

        // Get current location
        const currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        setLocation(currentLocation);

        // Get location name (reverse geocoding)
        try {
          const geocodeResult = await Location.reverseGeocodeAsync({
            latitude: currentLocation.coords.latitude,
            longitude: currentLocation.coords.longitude,
          });

          if (geocodeResult.length > 0) {
            const place = geocodeResult[0];
            const cityName =
              place.city ||
              place.subregion ||
              place.region ||
              "Unknown location";
            const district = place.district ?? "";
            setLocationName(cityName);
            setDistrict(district);
          } else {
            setLocationName("Current location");
          }
        } catch (geocodeError) {
          console.log("Error getting location name:", geocodeError);
          setLocationName("Current location");
        }

        setIsLoading(false);
      } catch (locationError) {
        console.log("Error getting location:", locationError);
        setError("Failed to get location");
        setLocationName("Location unavailable");
        setIsLoading(false);
      }
    })();
  }, []);

  return {
    location,
    locationPermission,
    locationName,
    district,
    isLoading,
    error,
  };
}
