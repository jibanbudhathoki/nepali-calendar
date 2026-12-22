import {
  useNepaliDatePicker,
  type DateSelectProps,
} from "../../../hooks/useNepaliDatePicker";
import { themeProps } from "../../themes";
export function NepaliDateSelect(props: DateSelectProps) {
  const { fields, labels, choose } = useNepaliDatePicker(props);
  return (
    <div className="nc nc-fields" {...themeProps(props)}>
      {fields.map(({ options, value, part }) => (
        <label key={part}>
          {labels[part]}
          <select
            aria-label={labels[part]}
            value={value ?? ""}
            onChange={(e) => choose(part, Number(e.target.value))}
          >
            {part === "day" && (
              <option disabled value="">
                —
              </option>
            )}
            {options.map((o) => (
              <option key={o.value} value={o.value} disabled={o.disabled}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}
