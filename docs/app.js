import {
  today,
  iso,
  formatBS,
  bsToAd,
  monthNames,
  weekdays,
  monthGrid,
  weekGrid,
  digits,
  addMonths,
  addDays,
  ordinal,
  parseBS,
  holidays2083,
} from "./core/index.js";
const $ = (id) => document.getElementById(id);
const now = today();
let cursor = now,
  selection = [now],
  mode = 0,
  lang = "en";
const modes = [
  "NepaliCalendar",
  "NepaliDateRangePicker",
  "NepaliMultiDatePicker",
  "NepaliWeekCalendar",
];
function step(n) {
  try {
    return mode === 3 ? addDays(cursor, n * 7) : addMonths(cursor, n);
  } catch {
    return null;
  }
}
function holiday(d) {
  return $("hol").checked
    ? holidays2083
        .filter((h) => h.ad === iso(bsToAd(d)))
        .map((h) => h[lang])
        .join(" · ")
    : "";
}
function select(d) {
  if (mode === 1) selection = selection.length === 1 ? [...selection, d] : [d];
  else if (mode === 2)
    selection = selection.some((x) => ordinal(x) === ordinal(d))
      ? selection.filter((x) => ordinal(x) !== ordinal(d))
      : [...selection, d];
  else selection = [d];
  selection.sort((a, b) => ordinal(a) - ordinal(b));
  draw();
}
function draw() {
  const { year, month } = cursor;
  $("heading").textContent =
    monthNames[lang][month - 1] + " " + digits(year, lang);
  $("prev").disabled = !step(-1);
  $("next").disabled = !step(1);
  $("lang").textContent = lang === "en" ? "नेपाली" : "English";
  const grid = $("grid");
  grid.replaceChildren();
  for (const day of weekdays[lang]) {
    const el = document.createElement("span");
    el.textContent = day;
    grid.append(el);
  }
  const dates = mode === 3 ? weekGrid(cursor) : monthGrid(year, month);
  const keys = selection.map(ordinal);
  for (const d of dates) {
    if (!d) {
      grid.append(document.createElement("span"));
      continue;
    }
    const key = ordinal(d.bs),
      b = document.createElement("button"),
      small = document.createElement("small");
    const festival = holiday(d.bs);
    b.textContent = digits(d.bs.day, lang);
    small.textContent = d.ad.day;
    b.append(small);
    b.title = [formatBS(d.bs, lang), iso(d.ad), festival]
      .filter(Boolean)
      .join(" · ");
    b.setAttribute("aria-label", b.title);
    b.setAttribute("aria-pressed", keys.includes(key));
    if (d.weekday === 6) b.classList.add("sat");
    if (key === ordinal(now)) b.classList.add("current");
    if (festival) b.classList.add("holiday");
    if (keys.includes(key)) b.classList.add("active");
    if (mode === 1 && keys[0] < key && key < keys[1])
      b.classList.add("between");
    b.onclick = () => {
      select(d.bs);
      grid
        .querySelectorAll("button")
        [dates.filter(Boolean).indexOf(d)]?.focus({ preventScroll: true });
    };
    grid.append(b);
  }
  $("result").textContent =
    selection
      .map((d) =>
        [formatBS(d, lang), iso(bsToAd(d)), holiday(d)]
          .filter(Boolean)
          .join(" · "),
      )
      .join(mode === 1 ? " → " : " / ") || "Select a date";
  const name = modes[mode];
  $("sample").textContent =
    "import { " +
    name +
    " } from '@jibanbudhathoki/nepali-calendar';\n\nexport default function Example() {\n  return (\n    <" +
    name +
    '\n      language="' +
    lang +
    '"\n      ' +
    ($("hol").checked ? "showHolidays\n      " : "") +
    ([0, 3].includes(mode) ? "onDateSelect" : "onChange") +
    "={value => console.log(value)}\n    />\n  );\n}";
  Array.from($("modes").children).forEach((b, i) => {
    b.setAttribute("aria-pressed", i === mode);
    b.onclick = () => {
      mode = i;
      selection = [];
      draw();
    };
  });
}
$("prev").onclick = () => {
  cursor = step(-1) ?? cursor;
  draw();
};
$("next").onclick = () => {
  cursor = step(1) ?? cursor;
  draw();
};
$("lang").onclick = () => {
  lang = lang === "en" ? "ne" : "en";
  draw();
};
$("hol").onchange = draw;
$("now").onclick = () => {
  cursor = now;
  selection = [now];
  draw();
};
$("manual").value = iso(now);
$("manual").oninput = () => {
  const date = parseBS($("manual").value);
  $("converted").textContent = date
    ? formatBS(date, "ne") + " → " + iso(bsToAd(date)) + " AD"
    : "Enter a valid BS date (2000–2090)";
};
$("manual").oninput();
document.querySelectorAll(".copy").forEach(
  (b) =>
    (b.onclick = async () => {
      try {
        await navigator.clipboard.writeText(b.nextElementSibling.textContent);
        b.textContent = "Copied";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(b.nextElementSibling);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        b.textContent = "Selected";
      }
      setTimeout(() => (b.textContent = "Copy"), 1800);
    }),
);
draw();
