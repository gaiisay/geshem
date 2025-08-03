import dayjs from "dayjs";
import { RefreshControl, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LocationHeader } from "./components/LocationHeader";
import { RadarMap } from "./components/RadarMap";
import { StatusMessage } from "./components/StatusMessage";
import { WeatherCard } from "./components/WeatherCard";
import { useLocation } from "./hooks/useLocation";
import { useWeather } from "./hooks/useWeather";
import { calculateFeelsLike } from "./utils/calculateFeelsLike";

export default function Index() {
  const {
    location,
    locationName,
    district,
    isLoading: locationLoading,
    error: locationError,
  } = useLocation();

  const { data, refetch, isRefetching, error } = useWeather({
    lat: location?.coords.latitude,
    lon: location?.coords.longitude,
    enabled: !!location,
  });

  if (error || !data) {
    return (
      <View className="flex-1 bg-[#EDF0F2]">
        <Text>Error: {error?.message}</Text>
      </View>
    );
  }

  const weather = data.weather;
  const fetchedAtDay = dayjs(weather.timestamp).format("dddd, DD. MMM");
  const fetchedAtTime = dayjs(weather.timestamp).format("HH:mm");
  const feelsLike = calculateFeelsLike(
    weather.temperature ?? 0,
    weather.relative_humidity ?? 0,
    weather.wind_speed_10 ?? 0
  );

  return (
    <SafeAreaView className="flex-1 bg-[#EDF0F2]" edges={["top"]}>
      <ScrollView
        className="flex-1 h-screen"
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
      >
        <LocationHeader locationName={locationName} district={district} />

        {locationError && (
          <StatusMessage type="error" message={locationError} />
        )}

        {locationLoading && (
          <StatusMessage
            type="loading"
            message="Getting your current location..."
          />
        )}

        {weather && (
          <WeatherCard
            weather={weather}
            fetchedAtDay={fetchedAtDay}
            fetchedAtTime={fetchedAtTime}
            feelsLike={feelsLike}
          />
        )}

        <View className="px-4 py-4">
          <RadarMap height={400} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
