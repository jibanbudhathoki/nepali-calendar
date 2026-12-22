import { useId } from "react";
import { useDateInput, type InputProps } from "../../../hooks/useDateInput";
import { themeProps } from "../../themes";
export type { InputProps } from "../../../hooks/useDateInput";
export function NepaliDateInput(props: InputProps) {
  const id = useId();
  const { text, change, error, ne, submit } = useDateInput(props);
  return (
    <div className="nc nc-input" {...themeProps(props)}>
      <input
        type="text"
        aria-label={ne ? "नेपाली मिति" : "BS date"}
        aria-invalid={error}
        aria-describedby={error ? id : undefined}
        placeholder={ne ? "२०८३-०१-०१" : "YYYY-MM-DD"}
        value={text}
        onChange={(e) => change(e.target.value)}
        onBlur={submit}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            e.currentTarget.blur();
          }
        }}
      />
      {error && (
        <div id={id} role="alert">
          {ne ? "मिति अमान्य वा उपलब्ध छैन" : "Invalid or unavailable BS date"}
        </div>
      )}
    </div>
  );
}
