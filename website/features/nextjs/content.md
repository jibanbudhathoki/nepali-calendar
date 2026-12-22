## Install with the App Router

Install the library in your Next.js project. Import its styles once in app/layout.tsx alongside your global CSS.

```bash
npm i np-calendar@VERSION
```

```tsx
import 'np-calendar/styles.css'
```

## Render on the server

In app/page.tsx, pass an explicit BS month so date cells are included in the initial HTML. Without an anchor the calendar chooses the current month after hydration.

```tsx
import { NepaliCalendar } from 'np-calendar/next'

export default function Page() {
  return <NepaliCalendar initialMonth={{ year: 2083, month: 1, day: 1 }} />
}
```

## Handle user input

Keep function props in a client component. Save this as app/Booking.tsx and render it from your page. Use `np-calendar/core` for server-side conversion.

```tsx
'use client'

import { NepaliDateSelect, iso } from 'np-calendar/next'

export default function Booking() {
  return <NepaliDateSelect onChange={({ ad }) => console.log(iso(ad))} />
}
```
