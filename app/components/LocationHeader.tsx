import { Text, View } from "react-native";

interface LocationHeaderProps {
  locationName: string;
  district: string;
}

export function LocationHeader({
  locationName,
  district,
}: LocationHeaderProps) {
  return (
    <View className="h-28 flex-col items-center justify-center">
      <Text className="text-xl font-bold">{locationName}</Text>
      <Text>{district}</Text>
    </View>
  );
}
