import { View } from "react-native";
import { MonthPicker } from "../MonthPicker";
import { YearPicker } from "../YearPicker";
import type { JumpProps } from "../../types/pickers";
export function MonthJump(props: JumpProps) {
  return (
    <View>
      <YearPicker {...props} />
      <MonthPicker {...props} />
    </View>
  );
}
