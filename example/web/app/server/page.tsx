// Server component. No event handlers or browser APIs cross the client boundary.
import { NepaliCalendar } from "np-calendar/next";
import { iso, bsToAd } from "np-calendar/core";
const first = { year: 2083, month: 1, day: 1 };
export default function ServerPage() {
  return (
    <main>
      <h1>Year start</h1>
      <p>{iso(bsToAd(first))}</p>
      <NepaliCalendar initialMonth={first} showHolidays />
    </main>
  );
}
