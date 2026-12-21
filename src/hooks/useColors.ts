import { useColorScheme } from "react-native";
import { palettes, type ThemeOptions } from "../themes";
export function useColors(props: ThemeOptions) {
  const system = useColorScheme();
  return {
    ...palettes[
      props.theme && props.theme !== "system"
        ? props.theme
        : system === "dark"
          ? "dark"
          : "light"
    ],
    ...props.colors,
  };
}
