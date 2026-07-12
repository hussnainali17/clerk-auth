import { useColorScheme, View, type ViewProps } from "react-native";

export function ThemedView({ style, ...props }: ViewProps) {
  const colorScheme = useColorScheme() ?? "light";
  const isDark = colorScheme === "dark";

  return (
    <View
      style={[{ backgroundColor: isDark ? "#1f1f1f" : "#ffffff" }, style]}
      {...props}
    />
  );
}
