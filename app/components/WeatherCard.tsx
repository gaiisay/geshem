import { Text, View } from "react-native";
import { Weather } from "../brightsky/types";
import { getWeatherIcon, WeatherIconType } from "../utils/getWeatherIcon";
import { WeatherMetric } from "./WeatherMetric";

interface WeatherCardProps {
  weather: Weather;
  fetchedAtDay: string;
  fetchedAtTime: string;
  feelsLike: number;
}

export function WeatherCard({
  weather,
  fetchedAtDay,
  fetchedAtTime,
  feelsLike,
}: WeatherCardProps) {
  // const { data, isLoading } = useQuery({
  //   queryKey: ["weather-description", weather],
  //   queryFn: () => generateWeatherDescription(weather),
  // });

  // Get the appropriate icon component
  const WeatherIconComponent = getWeatherIcon(weather.icon as WeatherIconType);

  // Loading animation state
  // const [dots, setDots] = useState(".");

  // useEffect(() => {
  //   if (!isLoading) return;

  //   const interval = setInterval(() => {
  //     setDots((prev) => {
  //       if (prev === ".") return "..";
  //       if (prev === "..") return "...";
  //       return ".";
  //     });
  //   }, 500);

  //   return () => clearInterval(interval);
  // }, [isLoading]);

  return (
    <View className="bg-white rounded-[50px] w-screen -min-h-screen-safe-offset-[58px] flex-col">
      <View className="px-8 py-6">
        <View className="flex-row items-center justify-between gap-2 mb-4">
          <Text className="font-semibold">{fetchedAtDay}</Text>
          <Text className="font-semibold">{fetchedAtTime}</Text>
        </View>
        <View className="relative">
          <Text className="text-[150px] font-bold">
            {weather.temperature ?? 0}°
          </Text>
          <View className="absolute top-0 right-0 pr-4 opacity-30">
            <WeatherIconComponent size={80} />
          </View>
        </View>
        {/* {isLoading ? (
          <Text className="text-lg font-semibold text-gray-500">{dots}</Text>
        ) : (
          <Text className="text-lg font-semibold">{data}</Text>
        )} */}
      </View>

      <View className="flex-row items-center justify-between w-screen border-t-2 border-b-2 border-[#EDF0F2]">
        <WeatherMetric label="Real Feel" value={feelsLike} unit="°" isLeft />
        <WeatherMetric
          label="Humidity"
          value={weather.relative_humidity ?? 0}
          unit="%"
        />
      </View>

      <View className="flex-row items-center justify-between w-screen border-b-2 border-[#EDF0F2]">
        <WeatherMetric
          label="Pressure"
          value={weather.pressure_msl ?? 0}
          unit="hPa"
          isLeft
        />
        <WeatherMetric
          label="Wind"
          value={weather.wind_speed_10 ?? 0}
          unit="km/h"
        />
      </View>

      <View className="flex-row items-center justify-between w-screen border-b-2 border-[#EDF0F2]">
        <WeatherMetric
          label="Visibility"
          value={weather.visibility ?? 0}
          unit="m"
          isLeft
        />
        <WeatherMetric
          label="Cloud Cover"
          value={weather.cloud_cover ?? 0}
          unit="%"
        />
      </View>
    </View>
  );
}
