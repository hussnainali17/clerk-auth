import { Text, useColorScheme, type TextProps } from "react-native";

export type ThemedTextProps = TextProps & {
  type?: "default" | "title" | "link";
};

export function ThemedText({
  type = "default",
  style,
  ...props
}: ThemedTextProps) {
  const colorScheme = useColorScheme() ?? "light";
  const isDark = colorScheme === "dark";

  const textStyle = [
    {
      color: isDark ? "#ECEDEE" : "#11181C",
    },
    type === "title" && {
      fontSize: 24,
      fontWeight: "700",
    },
    type === "link" && {
      color: "#0a7ea4",
      textDecorationLine: "underline",
    },
    style,
  ];

  return <Text style={textStyle} {...props} />;
}
