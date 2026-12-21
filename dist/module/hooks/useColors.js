"use strict";

import { useColorScheme } from "react-native";
import { palettes } from "../themes/index.js";
export function useColors(props) {
  const system = useColorScheme();
  return {
    ...palettes[props.theme && props.theme !== "system" ? props.theme : system === "dark" ? "dark" : "light"],
    ...props.colors
  };
}
//# sourceMappingURL=useColors.js.map