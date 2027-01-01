import { monthNames } from "../../../core";
import type { JumpProps } from "../../../types/pickers";
export type JumpOptions = Omit<JumpProps, "c">;
export function MonthPicker({
  names,
  year,
  month,
  min,
  max,
  lang,
  onSelect,
}: JumpOptions) {
  return (
    <div className="nc-months">
      {(names ?? monthNames[lang]).map((name, i) => (
        <button
          type="button"
          key={name}
          aria-pressed={i + 1 === month}
          disabled={
            (year === min.year && i + 1 < min.month) ||
            (year === max.year && i + 1 > max.month)
          }
          onClick={() => onSelect({ year, month: i + 1, day: 1 })}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
