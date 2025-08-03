import { Text, View } from "react-native";

interface StatusMessageProps {
  type: "error" | "loading" | "info";
  title?: string;
  message: string;
}

export function StatusMessage({ type, title, message }: StatusMessageProps) {
  const bgColor =
    type === "error"
      ? "bg-red-100"
      : type === "info"
        ? "bg-blue-100"
        : "bg-yellow-100";
  const textColor =
    type === "error"
      ? "text-red-800"
      : type === "info"
        ? "text-blue-800"
        : "text-yellow-800";

  return (
    <View className={`${bgColor} rounded-lg p-6 mx-4 mb-4`}>
      {title && (
        <Text className={`${textColor} text-lg font-semibold text-center mb-2`}>
          {title}
        </Text>
      )}
      <Text className={`${textColor} text-center`}>{message}</Text>
    </View>
  );
}
