import { digits } from "../../../core";
import type { JumpOptions } from "../MonthPicker";
export function YearPicker({
  year,
  month,
  min,
  max,
  lang,
  onSelect,
}: JumpOptions) {
  return (
    <select
      aria-label={lang === "ne" ? "वर्ष" : "Year"}
      value={year}
      onChange={(e) =>
        onSelect({ year: Number(e.target.value), month, day: 1 })
      }
    >
      {Array.from(
        { length: max.year - min.year + 1 },
        (_, i) => min.year + i,
      ).map((y) => (
        <option key={y} value={y}>
          {digits(y, lang)}
        </option>
      ))}
    </select>
  );
}
