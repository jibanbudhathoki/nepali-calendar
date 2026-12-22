import { useLocale } from "../../lib/locale";
import { useState } from "react";
import { adToBs, bsToAd, iso, parseBS, formatBS } from "np-calendar/react";
function convert(value, fromBS) {
  const input = value.replace(/[०-९]/g, (c) => String("०१२३४५६७८९".indexOf(c)));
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
  const { t } = useLocale();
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
          {t("BS → AD", "वि.सं. → ई.सं.")}
        </button>
        <button aria-pressed={!fromBS} onClick={() => switchMode(false)}>
          {t("AD → BS", "ई.सं. → वि.सं.")}
        </button>
      </div>
      <label>
        {fromBS
          ? t("Nepali date", "नेपाली मिति")
          : t("Gregorian date", "इस्वी मिति")}
        <input
          placeholder={t("YYYY-MM-DD", "वर्ष-महिना-गते")}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </label>
      <output aria-live="polite">
        {result
          ? result + (fromBS ? t(" AD", " ई.सं.") : t(" BS", " वि.सं."))
          : input
            ? t("Invalid or unsupported date", "मिति अमान्य वा सीमाबाहिर छ")
            : t("Enter a date", "मिति लेख्नुहोस्")}
      </output>
    </section>
  );
}
