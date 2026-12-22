import { useColors } from "../../hooks/useColors";
import { TextInput, View, Text } from "react-native";
import { useDateInput, type InputProps } from "../../hooks/useDateInput";
export type { InputProps } from "../../hooks/useDateInput";
export function NepaliDateInput(props: InputProps) {
  const { text, error, ne, submit, change } = useDateInput(props);
  const c = useColors(props);
  return (
    <View>
      <TextInput
        accessibilityLabel={ne ? "नेपाली मिति" : "BS date"}
        placeholder={ne ? "२०८३-०१-०१" : "YYYY-MM-DD"}
        placeholderTextColor={c.soft}
        style={{
          borderWidth: 1,
          borderRadius: 12,
          borderColor: error ? c.weekend : c.soft,
          color: c.ink,
          backgroundColor: c.surface,
          padding: 14,
        }}
        value={text}
        onChangeText={change}
        onEndEditing={submit}
        returnKeyType="done"
      />
      {error && (
        <Text accessibilityRole="alert" style={{ color: c.weekend }}>
          {ne ? "मिति अमान्य वा उपलब्ध छैन" : "Invalid or unavailable BS date"}
        </Text>
      )}
    </View>
  );
}
