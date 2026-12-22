import { useState } from "react";
import { adToBs, bsToAd, iso, parseBS, formatBS } from "np-calendar/react";
function convert(input, fromBS) {
  try {
    if (fromBS) {
      const date = parseBS(input);
      return date && iso(bsToAd(date));
    }
    const match = input.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (!match) return null;
    const date = adToBs({ year: +match[1], month: +match[2], day: +match[3] });
    return iso(date) + " · " + formatBS(date, "ne");
  } catch {
    return null;
  }
}
export default function Converter() {
  const [fromBS, setDirection] = useState(true);
  const [input, setInput] = useState("2083-01-01");
  const result = convert(input, fromBS);
  function switchMode(next) {
    if (next === fromBS) return;
    setInput(result?.split(" ")[0] || "");
    setDirection(next);
  }
  return (
    <section className="converter">
      <div className="modes">
        <button aria-pressed={fromBS} onClick={() => switchMode(true)}>
          BS → AD
        </button>
        <button aria-pressed={!fromBS} onClick={() => switchMode(false)}>
          AD → BS
        </button>
      </div>
      <label>
        {fromBS ? "Nepali date" : "Gregorian date"}
        <input
          placeholder="YYYY-MM-DD"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </label>
      <output aria-live="polite">
        {result
          ? result + (fromBS ? " AD" : " BS")
          : input
            ? "Invalid or unsupported date"
            : "Enter a date"}
      </output>
    </section>
  );
}
