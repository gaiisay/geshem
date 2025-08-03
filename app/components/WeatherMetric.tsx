import { Text, View } from "react-native";

interface WeatherMetricProps {
  label: string;
  value: number | string;
  unit: string;
  isLeft?: boolean;
}

export function WeatherMetric({
  label,
  value,
  unit,
  isLeft = false,
}: WeatherMetricProps) {
  return (
    <View
      className={`flex-col gap-2 ${isLeft ? "border-r-2 border-[#EDF0F2]" : ""} w-1/2 p-8`}
    >
      <Text>{label}</Text>
      <View className="flex-row gap-1 items-baseline">
        <Text className="font-semibold text-4xl">{value}</Text>
        <Text>{unit}</Text>
      </View>
    </View>
  );
}
